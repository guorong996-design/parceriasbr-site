# parceriasbr.com 官网：完整背景 + 科技风新版上线任务（给 Codex）

请先把这份文件从头读完再动手。不确定的地方先停下来问老板（国王），不要猜。

---

## 一、这个网站是干什么的
- parceriasbr.com 是我们在巴西做商务合作用的品牌官网，品牌名叫 **Parcerias BR**。
- 我们会给巴西的网红/博主发合作邮件，邀请他们帮**科技感很强的产品**做推广。博主收到邮件后会点进官网，所以网站的作用是：**让巴西网红一看就觉得我们是正规、可信、有科技感的品牌，不是骗子**。
- 第二个用途：**招募代理**，也就是手上有网红资源、有经验的人，他们帮我们对接网红，我们给他们工资和佣金。
- 网站全部用**巴西葡萄牙语（pt-BR）**。老板看不懂葡语，跟他汇报时用简体中文，说得简短、直白。
- 注册商是 Spaceship。邮箱用 Zoho 企业邮箱 `jose@parceriasbr.com`，Jose 负责谈判和回信。群发邮件走 Resend 的子域 `mail.parceriasbr.com`。
- **红线：网站上绝对不能出现 LuckyFizz、博彩、赌博、抽奖这类字眼或内容。**

## 二、网站内容（首页从上到下）
文件：`index.html`、`style.css`、`script.js`、`fx.js`（新版动效）、`img/`、`privacidade.html`（隐私政策）。
1. 顶部导航，菜单里有「Agentes」。
2. **首屏 hero**（`.hero`）：品牌介绍、WhatsApp 按钮，以及「Quero ser agente parceiro」按钮（跳到招募板块）。
3. **代理招募板块 `#agentes`**（老板最看重的部分，文案不要改）：
   - 每月底薪 **R$ 2.000 – 10.000**
   - 首次签约拿合同金额的 **10%** 作佣金，之后每次续约拿 **5%**
   - 每月完成 KPI 有额外奖金（Bônus mensal por metas）
   - 巴西重大节日有额外现金奖励
   - **100% 线上工作**，不用辞掉现在的工作（Trabalho 100% online）
   - 举例：合同 R$ 100.000，6 个月**保底能拿 R$ 30.000 佣金**（文案写「pelo menos R$ 30.000」）。计算器默认显示的是按公式实际算出来的 6 个月 R$ 35.000（首签 1 万 + 5 次续约各 5 千），老板知道而且同意，不用改。
   - 佣金计算器 `#comissao-calc`：可以拖动或输入合同金额和月数。
   - 报名按钮：WhatsApp `https://wa.me/60177869724`（页面上不显示号码），以及邮件 `jose@parceriasbr.com`。
4. `#seguranca`：防骗提示
5. `#quem-somos`：我们是谁
6. `#formatos`：合作形式（标签页切换）
7. `#como-funciona`：合作流程（标签页切换）
8. `#confiar`：为什么可以信任我们
9. `#faq`：常见问题（比如「Isso é golpe?」，就是“这是骗局吗？”），其中也有一条讲代理
10. 联系方式和页脚，页脚有隐私政策链接，右下角有悬浮的 WhatsApp 按钮。
- 隐私页 `privacidade.html` 里有一段「Estatísticas de acesso」（访问统计说明），配套的统计脚本是 `opa-analytics.js`。**统计脚本必须保留。**

## 三、代码在哪
- GitHub：https://github.com/guorong996-design/parceriasbr-site
  - `main` 分支：线上现在的旧版（浅色风，已经有代理招募板块）
  - `redesign-tech` 分支：**科技风新版**，老板已经认可这个设计。截图在 `design-preview/` 文件夹，照这个效果做。
- **注意：GitHub Pages 不是线上网站。** 2026-11-23 左右 DNS 改过，现在 `parceriasbr.com` 的 A 记录指向服务器 172.93.217.46；`www` 指向 custom-domains.chatgpt.site，现在打开是 Cloudflare 的验证页。所以推送到 GitHub 不会改变用户看到的网站，**要上线必须改服务器上的文件**。

## 四、新版设计（redesign-tech 分支）
- 颜色：深色底 `#070A12`，青绿霓虹 `#3EE0C5`，淡紫 `#7B8CFF`，WhatsApp 按钮用 `#25D366`
- 字体：标题 Space Grotesk，正文 Inter，代码感的小字用 IBM Plex Mono（都从 Google Fonts 加载）
- 动效（在 `fx.js` 里）：
  - 桌面有粒子连线背景（`canvas#fx-net`），手机只显示网格，系统开「减少动效」时全部关闭
  - 鼠标周围有光晕
  - 标题打字效果，上面有一行 `> parceriasbr.com`
  - 数字滚动计数，只用网站上已有的真实数字，**不要编造合作人数、城市数这类数据**
  - 卡片有流光边框，鼠标划过有 3D 倾斜
  - 滚动时板块渐入，边角有 HUD 风格的细线和扫描线
  - 发光手机周围有 WhatsApp、Stories、PIX 三个图标绕轨道转
- 原则：要有科技感，但不能像加密币或赌博网站；文字要清楚，手机优先。

## 五、你要做的事
1. 拉取 `redesign-tech` 分支。
2. **隐私页**改成和首页一样的科技风，正文一个字都不改，包括「Estatísticas de acesso」那段。
3. **首页加回 `opa-analytics.js`**：新版首页漏了这个脚本，隐私页里已经有了。
4. 测试桌面 1440 宽和手机 390 宽：
   - 没有横向溢出，控制台没有 JS 报错
   - 计算器、FAQ 展开、标签页切换都能用
   - WhatsApp 和邮件链接都对
   - 开「减少动效」时页面正常
   - 首屏不卡
5. 合并进 `main` 并推送。
6. 按第六部分上线到服务器。
7. 用中文向老板简短汇报：改了什么、测试结果、线上验证结果、附截图。

## 六、上线到服务器（只动 parceriasbr.com 这一个站）
- 服务器：172.93.217.46，SSH 用户 `king`，用已有的密钥登录。**不要试密码。** 如果你没有登录权限，就停下来告诉老板。
- 结构：nginx 里 `server_name parceriasbr.com` 没有静态目录，而是反代到 `127.0.0.1:3130` 的 `opa-web` 服务（Next.js）。文件都在 `/opt/opa/current/`：
  - `public/parcerias-site/` 和 `dist/client/parcerias-site/`：CSS、JS、`opa-analytics.js`、图片
  - 根路径的 `style.css`、`script.js`：隐私页通过相对路径引用
  - 首页和隐私页的 HTML 写死在 `dist/server/_next/static/parcerias-home-*.js`（服务端包）里，资源路径是 `/parcerias-site/...`
- 步骤：
  1. 把上面这些文件全部打成 tar 包备份
  2. 替换 CSS、JS，加上 `fx.js` 和 `img/`；把新的 HTML 合并进 `parcerias-home-*.js`，路径改成 `/parcerias-site/...`，并保留统计脚本
  3. **只重启 `opa-web`**。Node 会把文件缓存在内存里，不重启不生效。nginx 不要动。
  4. 验证：
     - `curl --resolve parceriasbr.com:443:172.93.217.46 https://parceriasbr.com/`：要能看到新版内容和 `opa-analytics.js`
     - 浏览器打开 https://parceriasbr.com 和 https://parceriasbr.com/privacidade.html 检查（加 `?v=随机数` 绕过缓存）
     - 确认 80 端口会跳转到 HTTPS
  5. 检查没问题就删掉备份；有问题就用备份回滚，然后告诉老板。

## 七、绝对不能碰
- **DNS**：不改任何记录。特别是 MX、SPF、DKIM、DMARC 和 `mail.` 子域的记录，Zoho 和 Resend 的邮件都靠它们。
- nginx 配置、172.93.217.46 上的其他网站和服务、guoxiaorong.grox.cc 网站。
- 不花钱，不买任何模板或服务。
- 不在聊天里显示任何密码或密钥。
- 网站上不能出现 LuckyFizz、博彩或赌博内容。
