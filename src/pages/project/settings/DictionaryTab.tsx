import { PlusOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Table,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useEffect, useState } from 'react';
import { useEnums } from '../hooks';
import {
  createEnumItem,
  createEnumType,
  deleteEnumItem,
  deleteEnumType,
  updateEnumItem,
} from '../service';
import { useStyles } from '../style';
import type { EnumItem, EnumSemantic } from '../types';
import { isEn, SEMANTIC_COLOR, SEMANTIC_TEXT, useProjectT } from '../utils';

const COLOR_OPTIONS = [
  'default',
  'blue',
  'geekblue',
  'purple',
  'cyan',
  'green',
  'gold',
  'orange',
  'red',
  'magenta',
].map((value) => ({ value, label: value }));

const SEMANTIC_OPTIONS: EnumSemantic[] = [
  'todo',
  'doing',
  'done',
  'blocked',
  'cancelled',
];

interface ItemFormValues {
  key: string;
  label: string;
  labelEn: string;
  color: string;
  semantic: EnumSemantic;
  order: number;
}

interface TypeFormValues {
  code: string;
  name: string;
  nameEn: string;
  scope: string;
}

/** 字典管理：左侧字典类型，右侧字典项；状态语义是门禁和看板的唯一依据 */
const DictionaryTab: React.FC = () => {
  const t = useProjectT();
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const { types, refresh } = useEnums();
  const [activeCode, setActiveCode] = useState<string>();
  const [itemForm] = Form.useForm<ItemFormValues>();
  const [typeForm] = Form.useForm<TypeFormValues>();
  const [itemModal, setItemModal] = useState<{
    open: boolean;
    edit?: EnumItem;
  }>({ open: false });
  const [typeOpen, setTypeOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!activeCode && types.length) setActiveCode(types[0].code);
  }, [types, activeCode]);

  const active = types.find((it) => it.code === activeCode) ?? types[0];

  const removeType = async () => {
    if (!active) return;
    try {
      await deleteEnumType(active.code);
      message.success(t('settings.deleted', '已删除'));
      setActiveCode(undefined);
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    }
  };

  const openCreate = () => {
    itemForm.setFieldsValue({
      key: '',
      label: '',
      labelEn: '',
      color: 'default',
      semantic: 'todo',
      order: (active?.items.length ?? 0) + 1,
    });
    setItemModal({ open: true });
  };

  const openEdit = (item: EnumItem) => {
    itemForm.setFieldsValue({
      key: item.key,
      label: item.label,
      labelEn: item.labelEn,
      color: item.color,
      semantic: item.semantic,
      order: item.order,
    });
    setItemModal({ open: true, edit: item });
  };

  const saveItem = async () => {
    if (!active) return;
    const values = await itemForm.validateFields().catch(() => null);
    if (!values) return;
    setSaving(true);
    try {
      if (itemModal.edit) {
        await updateEnumItem(active.code, itemModal.edit.key, values);
      } else {
        await createEnumItem(active.code, values);
      }
      message.success(t('settings.saved', '已保存'));
      setItemModal({ open: false });
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const saveType = async () => {
    const values = await typeForm.validateFields().catch(() => null);
    if (!values) return;
    setSaving(true);
    try {
      const created = await createEnumType(values);
      message.success(t('settings.saved', '已保存'));
      setTypeOpen(false);
      setActiveCode(created.code);
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const toggleEnabled = async (item: EnumItem, enabled: boolean) => {
    if (!active) return;
    try {
      await updateEnumItem(active.code, item.key, { enabled });
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    }
  };

  const columns: ColumnsType<EnumItem> = [
    {
      title: t('settings.field.label', '名称'),
      dataIndex: 'label',
      render: (_value, record) => (
        <div className={styles.tableName}>
          <span>
            {isEn(intl.locale) ? record.labelEn || record.label : record.label}
          </span>
          <span className={styles.muted}>{record.labelEn || record.label}</span>
        </div>
      ),
    },
    {
      title: t('settings.field.key', '编码'),
      dataIndex: 'key',
      width: 100,
    },
    {
      title: t('settings.field.semantic', '状态语义'),
      dataIndex: 'semantic',
      width: 100,
      render: (value: EnumSemantic) => (
        <Tag color={SEMANTIC_COLOR[value]} variant="filled">
          {isEn(intl.locale)
            ? SEMANTIC_TEXT[value].en
            : SEMANTIC_TEXT[value].zh}
        </Tag>
      ),
    },
    {
      title: t('settings.field.color', '颜色'),
      dataIndex: 'color',
      width: 90,
      render: (value: string) => (
        <Tag color={value} variant="filled">
          {value}
        </Tag>
      ),
    },
    {
      title: t('settings.field.order', '排序'),
      dataIndex: 'order',
      width: 60,
      align: 'right',
    },
    {
      title: t('settings.field.enabled', '启用'),
      dataIndex: 'enabled',
      width: 70,
      render: (value: boolean, record) => (
        <Switch
          size="small"
          checked={value}
          onChange={(checked) => toggleEnabled(record, checked)}
        />
      ),
    },
    {
      title: t('settings.field.system', '来源'),
      dataIndex: 'system',
      width: 80,
      render: (value?: boolean) => (
        <span className={styles.muted}>
          {value
            ? t('settings.system', '系统预置')
            : t('settings.custom', '自定义')}
        </span>
      ),
    },
    {
      title: t('field.action', '操作'),
      key: 'action',
      width: 100,
      render: (_value, record) => (
        <Space size={12}>
          <Button
            type="link"
            className={styles.linkButton}
            onClick={() => openEdit(record)}
          >
            {t('common.edit', '编辑')}
          </Button>
          {record.system ? null : (
            <Popconfirm
              title={t('settings.deleteItemTitle', '删除这个字典项？')}
              description={t(
                'settings.deleteItemDesc',
                '被业务数据引用的字典项不能删除',
              )}
              onConfirm={async () => {
                if (!active) return;
                try {
                  await deleteEnumItem(active.code, record.key);
                  message.success(t('settings.deleted', '已删除'));
                  refresh();
                } catch (error) {
                  message.error((error as Error).message);
                }
              }}
            >
              <Button type="link" className={styles.linkButton}>
                {t('common.delete', '删除')}
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.dictLayout}>
      <Card
        size="small"
        title={t('settings.enumTypes', '字典类型')}
        extra={
          <Button
            size="small"
            type="text"
            icon={<PlusOutlined />}
            onClick={() => {
              typeForm.resetFields();
              setTypeOpen(true);
            }}
          >
            {t('settings.addType', '新增')}
          </Button>
        }
        styles={{ body: { padding: 8 } }}
      >
        <div className={styles.dictSide}>
          {types.map((type) => (
            <button
              key={type.code}
              type="button"
              className={`${styles.dictType} ${
                type.code === active?.code ? styles.dictTypeActive : ''
              }`}
              onClick={() => setActiveCode(type.code)}
            >
              <span className={styles.dictTypeName}>
                {isEn(intl.locale) ? type.nameEn || type.name : type.name}
                {type.system ? null : (
                  <Tag color="blue" variant="filled" style={{ marginLeft: 6 }}>
                    {t('settings.custom', '自定义')}
                  </Tag>
                )}
              </span>
              <span className={styles.dictTypeCode}>
                {type.code} · {type.items.length} {t('settings.items', '项')}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <Card
        size="small"
        title={
          active
            ? `${isEn(intl.locale) ? active.nameEn || active.name : active.name} · ${active.code}`
            : t('settings.enumTypes', '字典类型')
        }
        extra={
          <Space>
            <span className={styles.muted}>
              {t('settings.scope', '适用：{scope}', {
                scope: active?.scope ?? '-',
              })}
            </span>
            {active && !active.system ? (
              <Popconfirm
                title={t('settings.deleteTypeTitle', '删除这个字典类型？')}
                description={t(
                  'settings.deleteTypeDesc',
                  '仅未使用的自定义类型可删除，系统类型不能删除',
                )}
                onConfirm={removeType}
              >
                <Button type="text" danger size="small">
                  {t('settings.deleteType', '删除类型')}
                </Button>
              </Popconfirm>
            ) : null}
            <Button
              type="primary"
              size="small"
              icon={<PlusOutlined />}
              onClick={openCreate}
            >
              {t('settings.addItem', '新增字典项')}
            </Button>
          </Space>
        }
        styles={{ body: { padding: 0 } }}
      >
        <Table<EnumItem>
          rowKey="key"
          size="middle"
          columns={columns}
          dataSource={active?.items ?? []}
          pagination={false}
          scroll={{ x: 720 }}
        />
      </Card>

      <Modal
        forceRender
        open={itemModal.open}
        title={
          itemModal.edit
            ? t('settings.editItem', '编辑字典项')
            : t('settings.addItem', '新增字典项')
        }
        onCancel={() => setItemModal({ open: false })}
        onOk={saveItem}
        confirmLoading={saving}
        okText={t('common.save', '保存')}
        cancelText={t('common.cancel', '取消')}
      >
        <Form<ItemFormValues> name="enumItem" form={itemForm} layout="vertical">
          <Form.Item
            name="key"
            label={t('settings.field.key', '编码')}
            rules={[
              {
                required: true,
                message: t('settings.keyRequired', '请填写编码'),
              },
              {
                pattern: /^[a-z][a-z0-9_-]*$/,
                message: t(
                  'settings.keyInvalid',
                  '小写字母开头，只能包含小写字母、数字、下划线和短横线',
                ),
              },
            ]}
          >
            <Input
              disabled={Boolean(itemModal.edit)}
              placeholder="priority_high"
            />
          </Form.Item>
          <Form.Item
            name="label"
            label={t('settings.field.label', '名称')}
            rules={[
              {
                required: true,
                message: t('settings.labelRequired', '请填写名称'),
              },
            ]}
          >
            <Input placeholder={t('settings.labelPlaceholder', '高优先级')} />
          </Form.Item>
          <Form.Item
            name="labelEn"
            label={t('settings.field.labelEn', '英文名称')}
          >
            <Input placeholder="High priority" />
          </Form.Item>
          <Form.Item
            name="semantic"
            label={t('settings.field.semantic', '状态语义')}
            extra={t(
              'settings.semanticHint',
              '看板分列、完成率、阶段门禁都按语义计算，不按名称计算',
            )}
            rules={[{ required: true }]}
          >
            <Select
              options={SEMANTIC_OPTIONS.map((value) => ({
                value,
                label: `${isEn(intl.locale) ? SEMANTIC_TEXT[value].en : SEMANTIC_TEXT[value].zh}（${value}）`,
              }))}
            />
          </Form.Item>
          <Form.Item name="color" label={t('settings.field.color', '颜色')}>
            <Select options={COLOR_OPTIONS} />
          </Form.Item>
          <Form.Item name="order" label={t('settings.field.order', '排序')}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        forceRender
        open={typeOpen}
        title={t('settings.addTypeTitle', '新增字典类型')}
        onCancel={() => setTypeOpen(false)}
        onOk={saveType}
        confirmLoading={saving}
        okText={t('common.save', '保存')}
        cancelText={t('common.cancel', '取消')}
      >
        <Form<TypeFormValues> name="enumType" form={typeForm} layout="vertical">
          <Form.Item
            name="code"
            label={t('settings.field.key', '编码')}
            rules={[
              {
                required: true,
                message: t('settings.keyRequired', '请填写编码'),
              },
              {
                pattern: /^[a-z][a-z0-9.]*$/,
                message: t(
                  'settings.typeKeyInvalid',
                  '小写字母开头，只能包含小写字母、数字和点',
                ),
              },
            ]}
          >
            <Input placeholder="requirement.priority" />
          </Form.Item>
          <Form.Item
            name="name"
            label={t('settings.field.label', '名称')}
            rules={[
              {
                required: true,
                message: t('settings.labelRequired', '请填写名称'),
              },
            ]}
          >
            <Input
              placeholder={t('settings.typeNamePlaceholder', '需求优先级')}
            />
          </Form.Item>
          <Form.Item
            name="nameEn"
            label={t('settings.field.labelEn', '英文名称')}
          >
            <Input placeholder="Requirement priority" />
          </Form.Item>
          <Form.Item name="scope" label={t('settings.scopeLabel', '适用范围')}>
            <Input placeholder={t('settings.scopePlaceholder', '需求')} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DictionaryTab;
