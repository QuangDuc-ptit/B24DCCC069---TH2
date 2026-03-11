import { Button, message, Upload, PageHeader, Tabs, Space, Modal } from 'antd';
import { UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { useEffect } from 'react';
import { useModel } from 'umi';
import './style.less';

import SubjectManagement from './SubjectManagement';
import KnowledgeBlockManagement from './KnowledgeBlockManagement';
import QuestionManagement from './QuestionManagement';
import StructureManagement from './StructureManagement';
import ExamManagement from './ExamManagement';

const { TabPane } = Tabs;

const QuestionBank: React.FC = () => {
  const qb = useModel('questionbank');

  useEffect(() => {
    qb.loadAll();
  }, []);

  const handleExport = () => {
    const data = qb.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'questionbank.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = JSON.parse(text);
        qb.importData(data);
        message.success('Dữ liệu đã được nạp');
      } catch (err) {
        message.error('Không đọc được file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="questionBankContainer">
      <PageHeader
        title="Quản lý ngân hàng câu hỏi"
        extra={
          <Space>
            <Button icon={<DownloadOutlined />} onClick={handleExport}>
              Xuất dữ liệu
            </Button>
            <Upload beforeUpload={(file) => { handleImport(file); return false; }} showUploadList={false}>
              <Button icon={<UploadOutlined />}>Nhập dữ liệu</Button>
            </Upload>
          </Space>
        }
      />
      <Tabs defaultActiveKey="subjects" size="large">
        <TabPane tab="Môn học" key="subjects">
          <SubjectManagement onRefresh={() => qb.loadAll()} />
        </TabPane>
        <TabPane tab="Khối kiến thức" key="knowledge">
          <KnowledgeBlockManagement onRefresh={() => qb.loadAll()} />
        </TabPane>
        <TabPane tab="Câu hỏi" key="questions">
          <QuestionManagement onRefresh={() => qb.loadAll()} />
        </TabPane>
        <TabPane tab="Cấu trúc" key="structures">
          <StructureManagement onRefresh={() => qb.loadAll()} />
        </TabPane>
        <TabPane tab="Đề thi" key="exams">
          <ExamManagement onRefresh={() => qb.loadAll()} />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default QuestionBank;
