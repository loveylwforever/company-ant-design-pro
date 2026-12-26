import {
  CheckOutlined,
  CloseOutlined,
  InboxOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Descriptions,
  Drawer,
  Empty,
  Input,
  Modal,
  Space,
  Timeline,
} from 'antd';
import React, { useEffect, useState } from 'react';
import { useEnums } from '../hooks';
import {
  archiveDeliverable,
  reviewDeliverable,
  submitDeliverable,
} from '../service';
import { useStyles } from '../style';
import type { Deliverable } from '../types';
import { bizTypeLabel, useProjectT } from '../utils';
import DictTag from './DictTag';

/** 交付物详情抽屉：看信息、看版本历史、提交 / 评审 / 归档都在这里闭环 */
const DeliverableDrawer: React.FC<{
  open: boolean;
  deliverable?: Deliverable;
  onClose: () => void;
  onChanged: () => void;
}> = ({ open, deliverable, onClose, onChanged }) => {
  const intl = useIntl();
  const t = useProjectT();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const { itemOf } = useEnums();
  const [current, setCurrent] = useState<Deliverable>();
  const [loading, setLoading] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [comment, setComment] = useState('');

  useEffect(() => {
    setCurrent(deliverable);
  }, [deliverable]);

  if (!current) {
    return (
      <Drawer open={open} onClose={onClose} size={520}>
        <Empty />
      </Drawer>
    );
  }

  const run = async (
    task: () => Promise<Deliverable>,
    success: string,
  ): Promise<boolean> => {
    setLoading(true);
    try {
      const updated = await task();
      setCurrent(updated);
      message.success(success);
      onChanged();
      return true;
    } catch (error) {
      message.error((error as Error).message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const statusItem = itemOf('deliverable.status', current.statusKey);
  const categoryItem = itemOf('deliverable.category', current.categoryKey);
  const bizLabel = bizTypeLabel(current.bizType, intl.locale);

  const actionLabel: Record<string, string> = {
    submit: t('deliverable.action.submit', '提交评审'),
    approve: t('deliverable.action.approve', '评审通过'),
    reject: t('deliverable.action.reject', '评审退回'),
    archive: t('deliverable.action.archive', '归档'),
  };

  const footer = (
    <Space>
      <Button onClick={onClose}>{t('common.close', '关闭')}</Button>
      {['draft', 'rejected'].includes(current.statusKey) ? (
        <Button
          type="primary"
          icon={<SendOutlined />}
          loading={loading}
          onClick={() =>
            run(
              () => submitDeliverable(current.id),
              t('deliverable.submitted', '已提交评审'),
            )
          }
        >
          {t('deliverable.action.submit', '提交评审')}
        </Button>
      ) : null}
      {current.statusKey === 'reviewing' ? (
        <>
          <Button
            danger
            icon={<CloseOutlined />}
            loading={loading}
            onClick={() => {
              setComment('');
              setRejectOpen(true);
            }}
          >
            {t('deliverable.action.reject', '退回')}
          </Button>
          <Button
            type="primary"
            icon={<CheckOutlined />}
            loading={loading}
            onClick={() =>
              run(
                () => reviewDeliverable(current.id, 'approve', '同意'),
                t('deliverable.approved', '已通过评审'),
              )
            }
          >
            {t('deliverable.action.approve', '通过')}
          </Button>
        </>
      ) : null}
      {current.statusKey === 'approved' ? (
        <Button
          icon={<InboxOutlined />}
          loading={loading}
          onClick={() =>
            run(
              () => archiveDeliverable(current.id),
              t('deliverable.archived', '已归档'),
            )
          }
        >
          {t('deliverable.action.archive', '归档')}
        </Button>
      ) : null}
    </Space>
  );

  return (
    <>
      <Drawer
        open={open}
        onClose={onClose}
        size={520}
        footer={footer}
        title={
          <Space size={8}>
            {current.name}
            <DictTag item={statusItem} />
          </Space>
        }
      >
        <Descriptions
          column={1}
          size="small"
          items={[
            {
              key: 'code',
              label: t('deliverable.field.code', '交付物编号'),
              children: current.code,
            },
            {
              key: 'biz',
              label: t('deliverable.field.biz', '所属对象'),
              children: `${bizLabel} · ${current.bizName ?? current.bizId}`,
            },
            {
              key: 'project',
              label: t('deliverable.field.project', '所属项目'),
              children: current.projectName ?? '-',
            },
            {
              key: 'category',
              label: t('deliverable.field.category', '类型'),
              children: <DictTag item={categoryItem} />,
            },
            {
              key: 'version',
              label: t('deliverable.field.version', '版本'),
              children: current.version,
            },
            {
              key: 'owner',
              label: t('deliverable.field.owner', '负责人'),
              children: current.owner,
            },
            {
              key: 'reviewer',
              label: t('deliverable.field.reviewer', '评审人'),
              children:
                current.reviewer ?? t('deliverable.unassigned', '未指定'),
            },
            {
              key: 'dueDate',
              label: t('deliverable.field.dueDate', '截止日期'),
              children: current.dueDate ?? '-',
            },
            {
              key: 'updatedAt',
              label: t('deliverable.field.updatedAt', '更新时间'),
              children: current.updatedAt,
            },
          ].filter(
            (item) =>
              item.key !== 'project' ||
              (current.bizType === 'product' &&
                current.projectName &&
                current.projectName !== current.bizName),
          )}
        />

        <h4>{t('deliverable.files', '文件')}</h4>
        {current.files.length ? (
          current.files.map((file) => (
            <div key={file.name} className={styles.fileRow}>
              <span>{file.name}</span>
              <span className={styles.drawerMeta}>{file.size}</span>
            </div>
          ))
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('deliverable.noFile', '还没有上传文件')}
          />
        )}

        <h4>{t('deliverable.reviews', '评审记录')}</h4>
        {current.reviews.length ? (
          <Timeline
            items={current.reviews.map((review) => ({
              key: review.id,
              content: (
                <div>
                  <div>
                    <span>{review.reviewer}</span>
                    <span className={styles.drawerMeta}>
                      {actionLabel[review.action]}
                    </span>
                    <span className={styles.drawerMeta}>{review.time}</span>
                  </div>
                  {review.comment ? (
                    <div className={styles.drawerMeta}>{review.comment}</div>
                  ) : null}
                </div>
              ),
            }))}
          />
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('deliverable.noReview', '还没有评审记录')}
          />
        )}
      </Drawer>

      <Modal
        open={rejectOpen}
        title={t('deliverable.rejectTitle', '退回交付物')}
        okText={t('deliverable.action.reject', '退回')}
        cancelText={t('common.cancel', '取消')}
        confirmLoading={loading}
        onCancel={() => setRejectOpen(false)}
        onOk={async () => {
          const done = await run(
            () => reviewDeliverable(current.id, 'reject', comment),
            t('deliverable.rejected', '已退回，需修改后重新提交'),
          );
          if (done) {
            setRejectOpen(false);
            setComment('');
          }
        }}
      >
        <Input.TextArea
          rows={3}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder={t(
            'deliverable.rejectPlaceholder',
            '说明需要补充或修改的内容',
          )}
        />
      </Modal>
    </>
  );
};

export default DeliverableDrawer;
