# 词序 · GRE 词汇工坊

[下载单文件应用](https://github.com/Vernichtung/GRE_3000/raw/refs/heads/main/index.html) · [查看源代码](src/) · [查看发音资料说明](THIRD_PARTY_NOTICES.md)

**3,062 个单词 · 9,186 条英汉双语例句 · 613 关**

下载根目录的 **index.html** 后，用浏览器打开即可学习。词表、例句、美式音标、记忆动画、图解和练习都在这一个文件里。无需安装软件、启动服务器或联网。朗读取决于设备上的英语语音包。跳转到韦氏词典需要联网。

## 学习方法

| 功能 | 用法 |
| --- | --- |
| 首页与今日学习 | 从上一次的单词或课程继续。每关最多五题，可以重练错题。 |
| 动画词表 | 按课程顺序或字母顺序浏览 62 组单词。点击单词查看音标、释义、记忆动画和三个语境。 |
| 双语例句 | 选择基础用法、书面表达或情景例句。先隐藏中文自己翻译，再显示译文核对。 |
| 例句检索 | 用英文、中文或音标搜索。选择「常用搭配」单独浏览 2,462 条短语。点击「语境自测」在原句中辨义。 |
| 自由练习与互动工坊 | 复习到期的单词，做选词、拼写、配对和拼词练习。 |
| 词源炼金 | 用带释义的词素或明确标注的拼写片段合成单词，解锁记忆卡。 |

学习记录保存在当前浏览器中。**更换文件位置、浏览器或设备前**，请在「学习记录」里导出备份。打开新版本后可导入该 JSON 文件。更新保留了原有编号和存储键。

## 发音与例句

音标采用宽式美式英语 IPA。ˈ 表示主重音，ˌ 表示次重音。每个条目优先显示当前用法的读音，部分多音词另附词性提示。例如形容词 *minute* 读 /maɪˈnuːt/，名词「分钟」读 /ˈmɪnɪt/。设备朗读单个多音词时可能选择其他读音，可以结合例句听读。

词表沿用《再要你命3000》正序与乱序表格整理后的顺序及释义。每个单词有三组英文例句和简体中文译文。例句标签表示学习场景。部分音标由 [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict) 转写，并按词义、词性做了调整和补充。许可声明已嵌入单文件。

## 项目结构

| 路径 | 内容 |
| --- | --- |
| `index.html` | 可直接打开、分享或部署到静态网站的单文件版本 |
| `src/index.template` | 编辑页面布局的模板 |
| `src/words.js`、`src/lexicon.js` | 词表、释义、动画提示和稳定编号 |
| `src/language.js` | 按词表顺序每行一个词，依次为单词、IPA、三组英文与中文 |
| `src/acting*.js`、`src/scenes/` | 动画与图解 |
| `src/*.css`、其他脚本与图标 | 界面、练习、存档与本地资源 |
| `scripts/`、`tests/` | 本地预览、离线打包和回归测试 |

## 用 PowerShell 开发

使用 Node.js 22 或更新版本，无需安装 npm 包。执行以下命令可在本地预览源码。

```powershell
git clone https://github.com/Vernichtung/GRE_3000.git
Set-Location GRE_3000
node scripts/serve.cjs
```

打开终端显示的网址。修改源码后，用 Ctrl+C 停止服务，在仓库根目录重新构建并测试。

```powershell
node scripts/update-offline.cjs
node --test tests/*.test.cjs
node scripts/build-single.cjs index.html
node scripts/build-single.cjs index.html --check
```

最后一条命令只检查生成结果。请在 `src/` 中修改内容，并将重新生成的 `index.html` 与源码一起提交。
