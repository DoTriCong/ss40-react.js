import { useEffect, useState } from "react";
import { Button, Form, Input, Modal, Pagination, Select, Table, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { categoriesApi, type Category } from "../services/api";

type CategoryStatus = "active" | "inactive";

export default function Categories() {
  const [rows, setRows] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CategoryStatus | "">("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const pageSize = 5;

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await categoriesApi.getAll({
        page,
        limit: pageSize,
        search,
        status: statusFilter || undefined
      });
      setRows(response.data);
      setTotal(response.total);
    } catch (error) {
      message.error('Không thể tải dữ liệu danh mục');
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, search, statusFilter]);

  const columns: ColumnsType<Category> = [
    { title: "Tên", dataIndex: "name", key: "name" },
    { title: "Mô tả", dataIndex: "description", key: "description" },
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

  function onEdit(row: Category) {
    setEditing(row);
    setOpen(true);
  }

  const onDelete = async (id: string) => {
    try {
      await categoriesApi.delete(id);
      message.success('Xóa danh mục thành công');
      loadData();
    } catch (error) {
      message.error('Không thể xóa danh mục');
      console.error('Error deleting category:', error);
    }
  };

  interface CategoryFormValues {
    name: string;
    description: string;
    status: CategoryStatus;
  }

  const onSubmit = async (values: CategoryFormValues) => {
    try {
      if (editing) {
        await categoriesApi.update(editing.id, values);
        message.success('Cập nhật danh mục thành công');
      } else {
        await categoriesApi.create(values);
        message.success('Thêm danh mục thành công');
      }
      setOpen(false);
      loadData();
    } catch (error) {
      message.error(editing ? 'Không thể cập nhật danh mục' : 'Không thể thêm danh mục');
      console.error('Error saving category:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-lg font-semibold">Quản lý danh mục</div>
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
          onChange={(v) => setStatusFilter((v as CategoryStatus) || "")}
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
        title={editing ? "Sửa danh mục" : "Thêm mới danh mục"}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          layout="vertical"
          onFinish={onSubmit}
          initialValues={editing ?? { status: "active" }}
        >
          <Form.Item
            name="name"
            label="Tên"
            rules={[{ required: true, message: "Nhập tên" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="description"
            label="Mô tả"
            rules={[{ required: true, message: "Nhập mô tả" }]}
          >
            <Input.TextArea rows={3} />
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