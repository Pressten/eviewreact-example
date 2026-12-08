import { createRoot } from 'react-dom/client';
import { IntlProvider } from 'react-intl';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import componentsLocales from '@nce/eview-react/locales';
import '@nce/eview-react/styles/aui3_1.css';
import '@nce/eview-react/styles/aui3_1_dark.css';
import './styles/base.css';
import './styles/light.css';
import './styles/theme.css';
import './styles/dark.css';
import App from './app.jsx';

// dayjs 中文 locale 注册（源项目由 antd locale 包附带注册，迁移后单独声明；
// 业务层 formatCnDate/formatWeekDate 实际用字面量 + 硬编码 WEEK_LABELS，运行时依赖性由步骤 7 验证）
dayjs.locale('zh-cn');

const locale = 'zh';
createRoot(document.getElementById('root')).render(
    <IntlProvider locale={locale} messages={componentsLocales[locale]}>
        <App />
    </IntlProvider>
);
