import { Button, Card, Drawer, Modal, Space, Table, Tag, message, Popconfirm, Select, Tooltip } from 'antd';
import { useModel } from 'umi';
import { useState } from 'react';
import { FileTextOutlined, DeleteOutlined, EyeOutlined, DownloadOutlined } from '@ant-design/icons';

const { Option } = Select;

interface ExamManagementProps {
  onRefresh?: () => void;
}

const ExamManagement: React.FC<ExamManagementProps> = ({ onRefresh }) => {
  const qb = useModel('questionbank');
  const [filterSubject, setFilterSubject] = useState<string>();
  const [detailDrawer, setDetailDrawer] = useState(false);
  const [selectedExam, setSelectedExam] = useState<QuestionBank.Exam | null>(null);

  const filteredExams = qb.exams.filter((e) => !filterSubject || e.subjectId === filterSubject);

  const columns = [
    { title: 'Mã đề thi', dataIndex: 'code', key: 'code', width: 140 },
    {
      title: 'Môn học',
      dataIndex: 'subjectId',
      key: 'subjectId',
      width: 180,
      render: (id: string) => qb.subjects.find((s) => s.id === id)?.name,
    },
    {
      title: 'Cấu trúc',
      dataIndex: 'structureId',
      key: 'structureId',
      render: (id: string) => qb.structures.find((s) => s.id === id)?.name,
    },
    {
      title: 'Số câu',
      dataIndex: 'questions',
      key: 'questions',
      width: 80,
      render: (qs: any[]) => <Tag color="blue">{qs?.length || 0}</Tag>,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      render: (date: string) => new Date(date).toLocaleDateString('vi-VN'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 200,
      render: (_: any, record: any) => (
        <Space>
          <Tooltip title="Xem chi tiết">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              size="small"
              onClick={() => {
                setSelectedExam(record);
                setDetailDrawer(true);
              }}
            >
              Xem
            </Button>
          </Tooltip>

          <Tooltip title="Xuất PDF">
            <Button
              icon={<DownloadOutlined />}
              size="small"
              onClick={() => {
                message.info('Tính năng xuất PDF sẽ được cập nhật');
              }}
            >
              Xuất
            </Button>
          </Tooltip>

          <Popconfirm
            title="Xác nhận"
            description="Bạn chắc chắn muốn xóa đề thi này?"
            onConfirm={() => {
              qb.removeExam(record.id);
              message.success('Đã xóa');
              onRefresh?.();
            }}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger size="small" icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleGenerateExam = async (structureId: string) => {
    try {
      const exam = qb.createExam(structureId);
      message.success('Tạo đề thi thành công!');
      onRefresh?.();
      Modal.info({
        title: 'Đề thi được tạo',
        content: (
          <div>
            <p>
              <strong>Mã đề:</strong> {exam.code}
            </p>
            <p>
              <strong>Số câu hỏi:</strong> {exam.questions.length}
            </p>
          </div>
        ),
      });
    } catch (e: any) {
      message.error(e?.message || 'Không thể tạo đề');
    }
  };

  const questionColumns = [
    { title: 'Mã câu', dataIndex: 'code', key: 'code', width: 100 },
    {
      title: 'Độ khó',
      dataIndex: 'difficulty',
      key: 'difficulty',
      width: 100,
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
      render: (id: string) => qb.knowledge.find((k) => k.id === id)?.name,
    },
    { title: 'Nội dung', dataIndex: 'content', key: 'content', ellipsis: true },
  ];

  return (
    <Card
      title={<span><FileTextOutlined /> Quản lý đề thi</span>}
      extra={
        <Space>
          <Select
            placeholder="Lọc theo môn"
            style={{ width: 200 }}
            allowClear
            onChange={(v) => setFilterSubject(v)}
          >
            {qb.subjects.map((s) => (
              <Option key={s.id} value={s.id}>
                {s.name} ({s.code})
              </Option>
            ))}
          </Select>
          <span>Tổng: {filteredExams.length}</span>
        </Space>
      }
    >
      <Card type="inner" title="Tạo đề thi từ cấu trúc" style={{ marginBottom: 24 }}>
        {qb.structures.length === 0 ? (
          <p style={{ color: '#999' }}>Không có cấu trúc</p>
        ) : (
          <Table
            dataSource={qb.structures}
            columns={[
              { title: 'Mã cấu trúc', dataIndex: 'code', key: 'code', width: 140 },
              { title: 'Tên cấu trúc', dataIndex: 'name', key: 'name' },
              {
                title: 'Môn học',
                dataIndex: 'subjectId',
                render: (id: string) => qb.subjects.find((s) => s.id === id)?.name,
              },
              {
                title: 'Thao tác',
                key: 'action',
                render: (_: any, record: any) => (
                  <Button onClick={() => handleGenerateExam(record.id)}>Tạo đề thi</Button>
                ),
              },
            ]}
            rowKey="id"
            pagination={{ pageSize: 5 }}
          />
        )}
      </Card>

      <Card type="inner" title="Danh sách đề thi">
        {filteredExams.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: 20 }}>
            Chưa có đề thi
          </p>
        ) : (
          <Table
            dataSource={filteredExams}
            columns={columns}
            rowKey="id"
            loading={qb.loading}
            pagination={{ pageSize: 10 }}
          />
        )}
      </Card>

      <Drawer
        title={`Chi tiết đề thi: ${selectedExam?.code}`}
        placement="right"
        onClose={() => setDetailDrawer(false)}
        visible={detailDrawer}
        width={1000}
      >
        {selectedExam && (
          <>
            <div style={{ marginBottom: 20, padding: 12, background: '#f5f5f5', borderRadius: 4 }}>
              <div><strong>Mã đề:</strong> {selectedExam.code}</div>
              <div><strong>Môn học:</strong> {qb.subjects.find((s) => s.id === selectedExam.subjectId)?.name}</div>
              <div><strong>Cấu trúc:</strong> {qb.structures.find((s) => s.id === selectedExam.structureId)?.name}</div>
              <div><strong>Ngày tạo:</strong> {new Date(selectedExam.createdAt).toLocaleString('vi-VN')}</div>
            </div>
            <h4>Danh sách câu hỏi ({selectedExam.questions.length})</h4>
            <Table
              dataSource={selectedExam.questions}
              columns={questionColumns}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              bordered
            />
          </>
        )}
      </Drawer>
    </Card>
  );
};

export default ExamManagement;
