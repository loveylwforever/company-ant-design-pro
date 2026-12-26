import { useIntl } from '@umijs/max';
import { App, Button, Switch, TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import type { NotificationSettings } from '../service';
import { updateNotifications } from '../service';
import { useStyles } from '../style';

type ChannelKey = 'site' | 'email' | 'sms' | 'browser';

const CHANNELS: { key: ChannelKey; id: string; title: string; desc: string }[] =
  [
    {
      key: 'site',
      id: 'site',
      title: '站内信',
      desc: '工单状态变更、指派与催办，会出现在右上角的消息中心。',
    },
    {
      key: 'email',
      id: 'email',
      title: '邮件',
      desc: '每日汇总 + 紧急事项即时推送，发送到账号绑定邮箱。',
    },
    {
      key: 'sms',
      id: 'sms',
      title: '短信',
      desc: '仅用于高优先级告警，夜间受免打扰时段约束。',
    },
    {
      key: 'browser',
      id: 'browser',
      title: '浏览器推送',
      desc: '需要授权浏览器通知权限，适合长时间挂着页面的场景。',
    },
  ];

/** 把 "22:00" 转成当天的 Dayjs，避免引入 dayjs 自定义解析插件 */
const toTime = (value: string): Dayjs => {
  const [hour, minute] = value.split(':').map(Number);
  return dayjs().hour(hour).minute(minute).second(0);
};

const NotificationTab: React.FC<{ settings: NotificationSettings }> = ({
  settings,
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [channels, setChannels] = useState({
    site: settings.site,
    email: settings.email,
    sms: settings.sms,
    browser: settings.browser,
  });
  const [dnd, setDnd] = useState<[Dayjs, Dayjs]>(() => [
    toTime(settings.dnd[0]),
    toTime(settings.dnd[1]),
  ]);
  const [saving, setSaving] = useState(false);

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.account.${id}`, defaultMessage: text });

  const onSave = async () => {
    setSaving(true);
    try {
      await updateNotifications({
        ...channels,
        dnd: [dnd[0].format('HH:mm'), dnd[1].format('HH:mm')],
      });
      message.success(t('notifySaved', '通知偏好已保存'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          {t('notifyChannels', '通知渠道')}
        </div>
        {CHANNELS.map((channel) => (
          <div key={channel.key} className={styles.settingRow}>
            <div className={styles.settingText}>
              <div>{t(`notify.${channel.id}`, channel.title)}</div>
              <div className={styles.settingDesc}>
                {t(`notify.${channel.id}.desc`, channel.desc)}
              </div>
            </div>
            <Switch
              checked={channels[channel.key]}
              onChange={(checked) =>
                setChannels((prev) => ({ ...prev, [channel.key]: checked }))
              }
            />
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          {t('notifyDnd', '免打扰时段')}
        </div>
        <div className={styles.settingRow}>
          <div className={styles.settingText}>
            <div>{t('notifyDndTitle', '这段时间内不推送非紧急消息')}</div>
            <div className={styles.settingDesc}>
              {t(
                'notifyDndDesc',
                '紧急告警仍会送达；消息会在时段结束后合并推送。',
              )}
            </div>
          </div>
          <TimePicker.RangePicker
            format="HH:mm"
            minuteStep={15}
            value={dnd}
            onChange={(value) => {
              if (value?.[0] && value[1]) {
                setDnd([value[0], value[1]]);
              }
            }}
          />
        </div>
      </section>

      <div className={styles.footerActions}>
        <Button type="primary" loading={saving} onClick={onSave}>
          {t('saveNotify', '保存偏好')}
        </Button>
      </div>
    </div>
  );
};

export default NotificationTab;
