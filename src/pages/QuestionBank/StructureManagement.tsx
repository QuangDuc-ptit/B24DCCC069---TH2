import { Button, Card, Form, Input, InputNumber, Modal, Space, Table, Tag, message, Popconfirm, Select } from 'antd';
import { useModel } from 'umi';
import { useState } from 'react';

const { Option } = Select;

interface StructureManagementProps {
  onRefresh?: () => void;
}

const StructureManagement: React.FC<StructureManagementProps> = ({ onRefresh }) => {
  const qb = useModel('questionbank');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [itemsFormVisible, setItemsFormVisible] = useState(false);
  const [itemForm] = Form.useForm();
  const [structureItems, setStructureItems] = useState<QuestionBank.ExamStructureItem[]>([]);

  const columns = [
    { title: 'Mã cấu trúc', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên cấu trúc', dataIndex: 'name', key: 'name', width: 250 },
    {
      title: 'Môn học',
      dataIndex: 'subjectId',
      key: 'subjectId',
      render: (id: string) => qb.subjects.find((s) => s.id === id)?.name,
    },
    {
      title: 'Số yêu cầu',
      dataIndex: 'items',
      key: 'items',
      render: (items: QuestionBank.ExamStructureItem[]) => items?.length || 0,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button
            type="primary"
            size="small"
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setStructureItems(record.items || []);
              setVisible(true);
            }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xác nhận"
            description="Bạn chắc chắn muốn xóa cấu trúc này?"
            onConfirm={() => {
              qb.removeStructure(record.id);
              message.success('Đã xóa');
              onRefresh?.();
            }}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger size="small">
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const itemColumns = [
    {
      title: 'Độ khó',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (d: string) => (
        <Tag
          color={d === 'easy' ? 'green' : d === 'medium' ? 'gold' : d === 'hard' ? 'volcano' : 'magenta'}
        >
          {qb.getDifficultyLabel(d as QuestionBank.Difficulty)}
        </Tag>
      ),
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'knowledgeBlockId',
      key: 'knowledgeBlockId',
      render: (id?: string) => id ? qb.knowledge.find((k) => k.id === id)?.name : 'Tất cả',
    },
    { title: 'Số câu', dataIndex: 'count', key: 'count' },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any, index: number) => (
        <Button
          danger
          size="small"
          onClick={() => {
            setStructureItems(structureItems.filter((_, i) => i !== index));
          }}
        >
          Xóa
        </Button>
      ),
    },
  ];

  const handleAddItem = async () => {
    try {
      const values = await itemForm.validateFields();
      setStructureItems([...structureItems, values]);
      itemForm.resetFields();
      setItemsFormVisible(false);
    } catch {
      message.error('Điền đủ thông tin');
    }
  };

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      if (structureItems.length === 0) {
        message.warning('Thêm ít nhất 1 yêu cầu');
        return;
      }
      qb.addOrUpdateStructure({ ...editing, ...vals, items: structureItems });
      message.success(editing ? 'Cập nhật thành công' : 'Thêm mới thành công');
      setVisible(false);
      form.resetFields();
      setStructureItems([]);
      setEditing(null);
      onRefresh?.();
    } catch (e: any) {
      message.error(e?.message || 'Lỗi');
    }
  };

  return (
    <Card
      title="Quản lý cấu trúc đề thi"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setStructureItems([]);
            setVisible(true);
          }}
        >
          + Thêm mới
        </Button>
      }
    >
      <Table dataSource={qb.structures} columns={columns} rowKey="id" loading={qb.loading} pagination={{ pageSize: 10 }} />

      <Modal
        title={editing ? 'Sửa cấu trúc' : 'Thêm cấu trúc'}
        visible={visible}
        onCancel={() => {
          setVisible(false);
          form.resetFields();
          setStructureItems([]);
          setEditing(null);
        }}
        onOk={handleSave}
        width={900}
      >
        <Form form={form} layout="vertical" style={{ marginBottom: 16 }}>
          <Form.Item
            name="code"
            label="Mã cấu trúc"
            rules={[{ required: true, message: 'Nhập mã cấu trúc' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="name"
            label="Tên cấu trúc"
            rules={[{ required: true, message: 'Nhập tên cấu trúc' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="subjectId"
            label="Môn học"
            rules={[{ required: true, message: 'Chọn môn học' }]}
          >
            <Select placeholder="Chọn môn học">
              {qb.subjects.map((s) => (
                <Option key={s.id} value={s.id}>
                  {s.name} ({s.code})
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>

        <div style={{ marginBottom: 16, padding: 12, background: '#f5f5f5', borderRadius: 4 }}>
          <h4>Yêu cầu ({structureItems.length})</h4>
          <Table
            dataSource={structureItems}
            columns={itemColumns}
            rowKey={(_, i) => i}
            pagination={false}
            bordered
            size="small"
          />
          <Button
            type="dashed"
            style={{ width: '100%', marginTop: 12 }}
            onClick={() => {
              itemForm.resetFields();
              setItemsFormVisible(true);
            }}
          >
            + Thêm yêu cầu
          </Button>
        </div>
      </Modal>

      <Modal
        title="Thêm yêu cầu"
        visible={itemsFormVisible}
        onCancel={() => setItemsFormVisible(false)}
        onOk={handleAddItem}
        width={600}
      >
        <Form form={itemForm} layout="vertical">
          <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}> 
            <Select placeholder="Chọn độ khó">
              <Option value="easy">Dễ</Option>
              <Option value="medium">Trung bình</Option>
              <Option value="hard">Khó</Option>
              <Option value="very-hard">Rất khó</Option>
            </Select>
          </Form.Item>
          <Form.Item name="knowledgeBlockId" label="Khối kiến thức (tùy chọn)">
            <Select placeholder="Tất cả" allowClear>
              {qb.knowledge.map((k) => (
                <Option key={k.id} value={k.id}>
                  {k.name} ({k.code})
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="count" label="Số lượng" rules={[{ required: true }]}> 
            <InputNumber min={1} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default StructureManagement;
