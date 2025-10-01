import { useEffect, useState } from "react";
import {
  Button,
  Form,
  Image,
  Input,
  Modal,
  Pagination,
  Select,
  Table,
  message,
  Upload,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { productsApi, categoriesApi, type Product, type Category } from "../services/api";
import { uploadApi } from "../services/upload";

type ProductStatus = "active" | "inactive";

export default function Products() {
  const [rows, setRows] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProductStatus | "">("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const pageSize = 5;

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);
  const [form] = Form.useForm();

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getAll({
        page,
        limit: pageSize,
        search,
        status: statusFilter || undefined
      });
      setRows(response.data);
      setTotal(response.total);
    } catch (error) {
      message.error('Không thể tải dữ liệu sản phẩm');
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await categoriesApi.getAll({ limit: 100 }); // Get all categories
      setCategories(response.data);
    } catch (error) {
      message.error('Không thể tải danh mục');
      console.error('Error loading categories:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, search, statusFilter]);

  useEffect(() => {
    loadCategories();
  }, []);

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Không xác định';
  };

  const columns: ColumnsType<Product> = [
    { title: "Mã", dataIndex: "code", key: "code", width: 120 },
    { title: "Tên", dataIndex: "name", key: "name" },
    { 
      title: "Danh mục", 
      dataIndex: "category", 
      key: "category", 
      width: 160,
      render: (categoryId: string) => getCategoryName(categoryId)
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      width: 140,
      render: (v: number) => v.toLocaleString() + " đ",
    },
    {
      title: "Ảnh",
      dataIndex: "image",
      key: "image",
      width: 120,
      render: (src: string) => (src ? <Image src={src} width={56} /> : "-"),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (s: string) => (s === "active" ? "Hoạt động" : "Ngừng"),
    },
    {
      title: "Thao tác",
      key: "actions",
      width: 160,
      render: (_, record) => (
        <div className="flex gap-2">
          <Button size="small" type="primary" onClick={() => onEdit(record)}>
            Sửa
          </Button>
          <Button size="small" danger onClick={() => onDelete(record.id)}>
            Xóa
          </Button>
        </div>
      ),
    },
  ];

  function onAdd() {
    setEditing(null);
    setOpen(true);
  }

  function onEdit(row: Product) {
    setEditing(row);
    setOpen(true);
  }

  const onDelete = async (id: string) => {
    try {
      await productsApi.delete(id);
      message.success('Xóa sản phẩm thành công');
      loadData();
    } catch (error) {
      message.error('Không thể xóa sản phẩm');
      console.error('Error deleting product:', error);
    }
  };

  interface ProductFormValues {
    code: string;
    name: string;
    category: string;
    price: number | string;
    image?: string;
    status: ProductStatus;
  }

  const onSubmit = async (values: ProductFormValues) => {
    try {
      const productData = {
        code: values.code,
        name: values.name,
        category: values.category,
        price: Number(values.price) || 0,
        image: values.image || '',
        status: values.status,
      };

      if (editing) {
        await productsApi.update(editing.id, productData);
        message.success('Cập nhật sản phẩm thành công');
      } else {
        await productsApi.create(productData);
        message.success('Thêm sản phẩm thành công');
      }
      setOpen(false);
      loadData();
    } catch (error) {
      message.error(editing ? 'Không thể cập nhật sản phẩm' : 'Không thể thêm sản phẩm');
      console.error('Error saving product:', error);
    }
  };

  const handleUpload = async (file: File) => {
    try {
      setUploading(true);
      const response = await uploadApi.uploadImage(file);
      form.setFieldsValue({ image: response.url });
      message.success('Upload ảnh thành công');
    } catch (error) {
      message.error('Upload ảnh thất bại');
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
    return false; // Prevent default upload
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-lg font-semibold">Quản lý sản phẩm</div>
        <Button type="primary" onClick={onAdd}>
          Thêm mới
        </Button>
      </div>

      <div className="flex justify-end gap-3">
        <Select
          placeholder="Trạng thái"
          className="min-w-40"
          allowClear
          value={statusFilter || undefined}
          onChange={(v) => setStatusFilter((v as ProductStatus) || "")}
          options={[
            { value: "active", label: "Hoạt động" },
            { value: "inactive", label: "Ngừng hoạt động" },
          ]}
        />
        <Input
          style={{ width: "300px" }}
          placeholder="Tìm kiếm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Table
        columns={columns}
        dataSource={rows}
        pagination={false}
        rowKey="id"
        loading={loading}
      />

      <div className="flex justify-end">
        <Pagination
          current={page}
          pageSize={pageSize}
          total={total}
          onChange={setPage}
        />
      </div>

      <Modal
        title={editing ? "Sửa sản phẩm" : "Thêm mới sản phẩm"}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          layout="vertical"
          onFinish={onSubmit}
          initialValues={editing ?? { status: "active" }}
          form={form}
        >
          <Form.Item
            name="code"
            label="Mã"
            rules={[{ required: true, message: "Nhập mã" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="name"
            label="Tên"
            rules={[{ required: true, message: "Nhập tên" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="category"
            label="Danh mục"
            rules={[{ required: true, message: "Chọn danh mục" }]}
          >
            <Select
              options={categories.map(cat => ({
                value: cat.id,
                label: cat.name
              }))}
              placeholder="Chọn danh mục"
            />
          </Form.Item>
          <Form.Item
            name="price"
            label="Giá"
            rules={[{ required: true, message: "Nhập giá" }]}
          >
            <Input type="number" min={0} />
          </Form.Item>
          <Form.Item name="image" label="Ảnh">
            <div className="space-y-2">
              <Input placeholder="URL ảnh" />
              <Upload
                beforeUpload={handleUpload}
                showUploadList={false}
                disabled={uploading}
              >
                <Button icon={<UploadOutlined />} loading={uploading}>
                  Upload ảnh (Cloudinary)
                </Button>
              </Upload>
            </div>
          </Form.Item>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: "active", label: "Hoạt động" },
                { value: "inactive", label: "Ngừng" },
              ]}
            />
          </Form.Item>
          <Form.Item noStyle>
            <div className="flex justify-end gap-2">
              <Button onClick={() => setOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}