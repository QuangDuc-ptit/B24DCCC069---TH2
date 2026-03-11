import { Button, Card, Form, Input, InputNumber, Modal, Space, Table, message } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

interface SubjectManagementProps {
  onRefresh?: () => void;
}

const SubjectManagement: React.FC<SubjectManagementProps> = ({ onRefresh }) => {
  const qb = useModel('questionbank');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const columns = [
    { title: 'Mã môn', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên môn', dataIndex: 'name', key: 'name', width: 200 },
    { title: 'Tín chỉ', dataIndex: 'credits', key: 'credits', width: 100 },
    { title: 'Mô tả', dataIndex: 'description', key: 'description', ellipsis: true },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: any) => (
        <Space>
          <Button
            type="primary"
            size="small"
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setVisible(true);
            }}
          >
            Sửa
          </Button>
          <Button
            danger
            size="small"
            onClick={() => {
              Modal.confirm({
                title: 'Xác nhận',
                content: 'Bạn chắc chắn muốn xóa môn học này?',
                okText: 'Xóa',
                cancelText: 'Hủy',
                onOk: () => {
                  qb.removeSubject(record.id);
                  message.success('Đã xóa');
                  onRefresh?.();
                },
              });
            }}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      qb.addOrUpdateSubject({ ...editing, ...vals });
      message.success(editing ? 'Cập nhật thành công' : 'Thêm mới thành công');
      setVisible(false);
      form.resetFields();
      setEditing(null);
      onRefresh?.();
    } catch (e: any) {
      message.error(e?.message || 'Lỗi');
    }
  };

  return (
    <Card
      title="Danh mục môn học"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setVisible(true);
          }}
        >
          + Thêm mới
        </Button>
      }
    >
      <Table
        dataSource={qb.subjects}
        columns={columns}
        rowKey="id"
        loading={qb.loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editing ? 'Sửa môn học' : 'Thêm môn học'}
        visible={visible}
        onCancel={() => {
          setVisible(false);
          form.resetFields();
          setEditing(null);
        }}
        onOk={handleSave}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="code"
            label="Mã môn"
            rules={[{ required: true, message: 'Nhập mã môn' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="name"
            label="Tên môn"
            rules={[{ required: true, message: 'Nhập tên môn' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="credits"
            label="Số tín chỉ"
            rules={[{ required: true, message: 'Nhập số tín chỉ' }]}
          >
            <InputNumber min={1} />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default SubjectManagement;
