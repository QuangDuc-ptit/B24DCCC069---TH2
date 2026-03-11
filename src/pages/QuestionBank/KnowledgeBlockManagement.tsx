import { Button, Card, Form, Input, Modal, Space, Table, message } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

interface KnowledgeBlockManagementProps {
  onRefresh?: () => void;
}

const KnowledgeBlockManagement: React.FC<KnowledgeBlockManagementProps> = ({ onRefresh }) => {
  const qb = useModel('questionbank');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const columns = [
    { title: 'Mã khối', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên khối', dataIndex: 'name', key: 'name', width: 200 },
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
                content: 'Bạn chắc chắn muốn xóa khối này?',
                okText: 'Xóa',
                cancelText: 'Hủy',
                onOk: () => {
                  qb.removeKnowledge(record.id);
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
      qb.addOrUpdateKnowledge({ ...editing, ...vals });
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
      title="Danh mục khối kiến thức"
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
        dataSource={qb.knowledge}
        columns={columns}
        rowKey="id"
        loading={qb.loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editing ? 'Sửa khối kiến thức' : 'Thêm khối kiến thức'}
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
            label="Mã khối"
            rules={[{ required: true, message: 'Nhập mã khối' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="name"
            label="Tên khối"
            rules={[{ required: true, message: 'Nhập tên khối' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default KnowledgeBlockManagement;
