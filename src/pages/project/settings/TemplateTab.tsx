import { PlusOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Col,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Switch,
  Table,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import DictTag from '../components/DictTag';
import { useEnums, useTemplates } from '../hooks';
import { createTemplate, updateTemplate } from '../service';
import { useStyles } from '../style';
import type { BizType, DeliverableTemplate } from '../types';
import { BIZ_TYPE_OPTIONS, bizTypeLabel, useProjectT } from '../utils';

interface TemplateFormValues {
  name: string;
  categoryKey: string;
  bizType: BizType;
  stageKey?: string;
  required: boolean;
  description?: string;
}

/** 交付物模板：定义每类对象在什么阶段应该交付什么，立项时自动生成清单 */
const TemplateTab: React.FC = () => {
  const t = useProjectT();
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const { itemOf, optionsOf } = useEnums();
  const { templates, refresh } = useTemplates();
  const [form] = Form.useForm<TemplateFormValues>();
  const [modal, setModal] = useState<{
    open: boolean;
    edit?: DeliverableTemplate;
  }>({ open: false });
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    form.setFieldsValue({
      name: '',
      categoryKey: 'doc',
      bizType: 'project',
      stageKey: undefined,
      required: true,
      description: '',
    });
    setModal({ open: true });
  };

  const openEdit = (template: DeliverableTemplate) => {
    form.setFieldsValue({
      name: template.name,
      categoryKey: template.categoryKey,
      bizType: template.bizType,
      stageKey: template.stageKey,
      required: template.required,
      description: template.description,
    });
    setModal({ open: true, edit: template });
  };

  const save = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;
    setSaving(true);
    try {
      if (modal.edit) {
        await updateTemplate(modal.edit.id, values);
      } else {
        await createTemplate(values);
      }
      message.success(t('settings.saved', '已保存'));
      setModal({ open: false });
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnsType<DeliverableTemplate> = [
    {
      title: t('settings.template.name', '模板名称'),
      dataIndex: 'name',
    },
    {
      title: t('settings.template.biz', '适用对象'),
      dataIndex: 'bizType',
      width: 110,
      render: (value: BizType) => bizTypeLabel(value, intl.locale),
    },
    {
      title: t('project.field.stage', '阶段'),
      dataIndex: 'stageKey',
      width: 120,
      render: (value?: string) =>
        value ? <DictTag item={itemOf('project.stage', value)} /> : '-',
    },
    {
      title: t('deliverable.field.category', '类型'),
      dataIndex: 'categoryKey',
      width: 110,
      render: (value: string) => (
        <DictTag item={itemOf('deliverable.category', value)} />
      ),
    },
    {
      title: t('settings.template.required', '必备'),
      dataIndex: 'required',
      width: 90,
      render: (value: boolean) =>
        value ? (
          <Tag color="gold" variant="filled">
            {t('deliverable.required', '必备')}
          </Tag>
        ) : (
          <span className={styles.muted}>
            {t('settings.template.optional', '可选')}
          </span>
        ),
    },
    {
      title: t('settings.template.description', '说明'),
      dataIndex: 'description',
      ellipsis: true,
    },
    {
      title: t('field.action', '操作'),
      key: 'action',
      width: 80,
      render: (_value, record) => (
        <Button
          type="link"
          className={styles.linkButton}
          onClick={() => openEdit(record)}
        >
          {t('common.edit', '编辑')}
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className={styles.filters} style={{ justifyContent: 'flex-end' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          {t('settings.template.add', '新增模板')}
        </Button>
      </div>
      <Table<DeliverableTemplate>
        rowKey="id"
        columns={columns}
        dataSource={templates}
        pagination={false}
        scroll={{ x: 900 }}
      />

      <Modal
        forceRender
        open={modal.open}
        title={
          modal.edit
            ? t('settings.template.edit', '编辑交付物模板')
            : t('settings.template.add', '新增交付物模板')
        }
        onCancel={() => setModal({ open: false })}
        onOk={save}
        confirmLoading={saving}
        okText={t('common.save', '保存')}
        cancelText={t('common.cancel', '取消')}
      >
        <Form<TemplateFormValues>
          name="templateForm"
          form={form}
          layout="vertical"
        >
          <Form.Item
            name="name"
            label={t('settings.template.name', '模板名称')}
            rules={[
              {
                required: true,
                message: t('settings.labelRequired', '请填写名称'),
              },
            ]}
          >
            <Input
              placeholder={t('settings.template.namePlaceholder', '项目计划')}
            />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="bizType"
                label={t('settings.template.biz', '适用对象')}
                rules={[{ required: true }]}
              >
                <Select
                  options={BIZ_TYPE_OPTIONS.map((it) => ({
                    value: it.value,
                    label: bizTypeLabel(it.value, intl.locale),
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="stageKey"
                label={t('project.field.stage', '阶段')}
              >
                <Select
                  allowClear
                  options={optionsOf('project.stage')}
                  placeholder={t(
                    'settings.template.stagePlaceholder',
                    '不限阶段',
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="categoryKey"
            label={t('deliverable.field.category', '类型')}
            rules={[{ required: true }]}
          >
            <Select options={optionsOf('deliverable.category')} />
          </Form.Item>
          <Form.Item
            name="required"
            label={t('settings.template.required', '必备')}
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <Form.Item
            name="description"
            label={t('settings.template.description', '说明')}
          >
            <Input.TextArea rows={3} maxLength={120} showCount />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default TemplateTab;
