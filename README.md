# HAOLING JI 陶艺家官方网站

使用原生 HTML、CSS 和 JavaScript 的静态网站。首次访问默认显示日语，可通过页头的 JP / CN / EN 切换日语、简体中文和英语。浏览器会记住所选语言。源码可直接作为静态产物部署。

## 本地预览

在仓库根目录运行 `python3 -m http.server 3000`，在本机浏览器访问 `http://localhost:3000/`。

## 部署

| 平台 | 配置 |
| --- | --- |
| GitHub Pages | 在 **Settings → Pages** 中选择 **Deploy from a branch**，选择包含站点文件的分支和 **/(root)**，然后保存。仓库根目录中的 `.nojekyll` 会跳过 Jekyll 处理。 |
| Cloudflare Pages | 创建 Pages 项目并连接此仓库，选择包含站点文件的生产分支。框架预设选 **None**，构建命令留空，构建输出目录填 `.`，根目录留空。 |

页面资源使用相对路径，可在独立域名根目录和 GitHub Pages 的仓库子路径下访问。

## 更新内容

- 在 `index.html` 中更新日语正文和对应的 `data-zh` 中文译文、`data-en` 英文译文。导航等无障碍标签使用 `aria-label`、`data-zh-label` 和 `data-en-label`。页面标题及描述的译文在 `assets/site.js`。
- 将授权公开的图片加入 `assets/`，用带有替代文本的 `img` 替换相应的 `.image-space` 元素，并更新图注。
- 在对应栏目补充真实的创作资料、展览记录、履历及可公开的联系方式。

## 字体

英文优先使用系统的 Helvetica Neue，依次回退至 Helvetica、Arial 和默认无衬线字体。日语与简体中文使用 `assets/fonts/` 中自行托管的 Noto Sans JP 和 Noto Sans SC 400 字重 WOFF2 子集，附 SIL Open Font License。新增字符超出子集覆盖范围时，浏览器使用对应语言的系统无衬线备用字体。更新文案后，可从上游字体重新生成子集。

- [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp)
- [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)
