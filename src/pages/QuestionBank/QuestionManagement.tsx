import { Button, Card, Form, Input, Modal, Select, Space, Table, Tag, message } from 'antd';
import { useState, useMemo } from 'react';
import { useModel } from 'umi';

const { Option } = Select;

interface QuestionManagementProps {
  onRefresh?: () => void;
}

const QuestionManagement: React.FC<QuestionManagementProps> = ({ onRefresh }) => {
  const qb = useModel('questionbank');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [searchFilters, setSearchFilters] = useState<any>({});

  const filteredQuestions = useMemo(() => {
    let result = qb.questions;
    if (searchFilters.subjectId) result = result.filter((q) => q.subjectId === searchFilters.subjectId);
    if (searchFilters.knowledgeBlockId)
      result = result.filter((q) => q.knowledgeBlockId === searchFilters.knowledgeBlockId);
    if (searchFilters.difficulty) result = result.filter((q) => q.difficulty === searchFilters.difficulty);
    return result;
  }, [qb.questions, searchFilters]);

  const columns = [
    { title: 'Mã câu', dataIndex: 'code', key: 'code', width: 120 },
    {
      title: 'Môn',
      dataIndex: 'subjectId',
      key: 'subjectId',
      width: 150,
      render: (id: string) => qb.subjects.find((s) => s.id === id)?.name,
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'knowledgeBlockId',
      key: 'knowledgeBlockId',
      width: 150,
      render: (id: string) => qb.knowledge.find((k) => k.id === id)?.name,
    },
    {
      title: 'Độ khó',
      dataIndex: 'difficulty',
      key: 'difficulty',
      width: 120,
      render: (difficulty: string) => (
        <Tag
          color={
            difficulty === 'easy'
              ? 'green'
              : difficulty === 'medium'
                ? 'gold'
                : difficulty === 'hard'
                  ? 'volcano'
                  : 'magenta'
          }
        >
          {qb.getDifficultyLabel(difficulty as QuestionBank.Difficulty)}
        </Tag>
      ),
    },
    { title: 'Nội dung', dataIndex: 'content', key: 'content', width: 300, ellipsis: true },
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
                content: 'Bạn chắc chắn muốn xóa câu hỏi này?',
                okText: 'Xóa',
                cancelText: 'Hủy',
                onOk: () => {
                  qb.removeQuestion(record.id);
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
      qb.addOrUpdateQuestion({ ...editing, ...vals });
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
      title="Quản lý câu hỏi"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setVisible(true);
          }}
        >
          + Thêm câu hỏi
        </Button>
      }
    >
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Select
            placeholder="Môn học"
            style={{ width: 180 }}
            allowClear
            onChange={(v) => setSearchFilters({ ...searchFilters, subjectId: v })}
          >
            {qb.subjects.map((s) => (
              <Option key={s.id} value={s.id}>
                {s.name} ({s.code})
              </Option>
            ))}
          </Select>
          <Select
            placeholder="Khối kiến thức"
            style={{ width: 180 }}
            allowClear
            onChange={(v) => setSearchFilters({ ...searchFilters, knowledgeBlockId: v })}
          >
            {qb.knowledge.map((k) => (
              <Option key={k.id} value={k.id}>
                {k.name} ({k.code})
              </Option>
            ))}
          </Select>
          <Select
            placeholder="Độ khó"
            style={{ width: 160 }}
            allowClear
            onChange={(v) => setSearchFilters({ ...searchFilters, difficulty: v })}
          >
            <Option value="easy">Dễ</Option>
            <Option value="medium">Trung bình</Option>
            <Option value="hard">Khó</Option>
            <Option value="very-hard">Rất khó</Option>
          </Select>
          <Button onClick={() => setSearchFilters({})}>Xóa bộ lọc</Button>
          <span>Tìm thấy: {filteredQuestions.length}</span>
        </Space>
      </div>
      <Table
        dataSource={filteredQuestions}
        columns={columns}
        rowKey="id"
        loading={qb.loading}
        pagination={{ pageSize: 15 }}
      />

      <Modal
        title={editing ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}
        visible={visible}
        onCancel={() => {
          setVisible(false);
          form.resetFields();
          setEditing(null);
        }}
        onOk={handleSave}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="code"
            label="Mã câu"
            rules={[{ required: true, message: 'Nhập mã câu' }]}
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
          <Form.Item
            name="knowledgeBlockId"
            label="Khối kiến thức"
            rules={[{ required: true, message: 'Chọn khối kiến thức' }]}
          >
            <Select placeholder="Chọn khối kiến thức">
              {qb.knowledge.map((k) => (
                <Option key={k.id} value={k.id}>
                  {k.name} ({k.code})
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="difficulty"
            label="Độ khó"
            rules={[{ required: true, message: 'Chọn độ khó' }]}
          >
            <Select placeholder="Chọn độ khó">
              <Option value="easy">Dễ</Option>
              <Option value="medium">Trung bình</Option>
              <Option value="hard">Khó</Option>
              <Option value="very-hard">Rất khó</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="content"
            label="Nội dung câu hỏi"
            rules={[{ required: true, message: 'Nhập nội dung' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default QuestionManagement;
