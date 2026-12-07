# QLOCKS 自动打击 · QLOCKS Auto Hit

[中文](#中文) · [English](#english) · [MIT License](LICENSE)

## 中文

这是 [QLOCKS](https://qlocks.fun/#game) 的社区用户脚本。它在浏览器里识别游戏画布上飞来的目标，优先点击更靠近锁的目标。

### 安装

下面两种方式选一种即可。

**Tampermonkey**

1. 在浏览器里安装 [Tampermonkey](https://www.tampermonkey.net/)。
2. 打开 [脚本源码](qlocks-auto-hit.user.js)，点 **Raw**。浏览器如果弹出安装页，点 **Install**。如果显示的是代码，就复制全文，在 Tampermonkey 里点 **新建脚本**，替换模板并保存。
3. 打开或刷新 [QLOCKS 游戏页](https://qlocks.fun/#game)。计分板下方应该出现 **开启自动打击**。

**Chrome 书签**

1. 打开 [书签文件](qlocks-bookmark.html)，用 GitHub 的 **Download raw file** 按钮把 HTML 保存到电脑。
2. 打开 Chrome 的 **书签管理器**，点右上角 **整理** → **导入书签**，选刚才下载的 HTML。
3. 切回 [QLOCKS 游戏页](https://qlocks.fun/#game)，从 **已导入** 文件夹点击 **QLOCKS 自动打击**。刷新游戏页后，再点一次书签即可重新加载。

### 开打

1. 点击 **开启自动打击**，看到「已开启，等你手动开局」。
2. 你自己点 **Play** 或 **Try Again** 开局。正式开局会用掉一次游戏机会。
3. 保持游戏标签页在前台。脚本在这一局结束时自动关闭，也可以随时点 **关闭自动打击**。下一局要重新开启。

命中判定、分数和铸造资格以官网为准。官网改变画布颜色、布局或计分流程后，脚本可能需要更新。钱包连接、铸造和签名由玩家在官网操作。

## English

This community userscript for [QLOCKS](https://qlocks.fun/#game) detects visible targets on the game canvas and clicks the ones closest to the lock first. Detection runs locally in your browser.

### Install

Choose either method.

**Tampermonkey**

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Open the [userscript](qlocks-auto-hit.user.js) and click **Raw**. If Tampermonkey opens an installation page, click **Install**. If the browser shows plain code, copy it, create a new script in Tampermonkey, replace the template, and save.
3. Open or reload the [QLOCKS game](https://qlocks.fun/#game). Look for **开启自动打击** (Enable Auto Hit) below the scoreboard.

**Chrome bookmark**

1. Open the [bookmark file](qlocks-bookmark.html) and use GitHub's **Download raw file** button to save the HTML file.
2. Open Chrome's **Bookmark Manager** and choose **Organize** → **Import bookmarks**. Select the HTML file.
3. Return to the [QLOCKS game](https://qlocks.fun/#game) and click **QLOCKS 自动打击** in the **Imported** folder. After reloading the game page, click the bookmark again to load the controls.

### Play

1. Click **开启自动打击** (Enable Auto Hit). The status says **已开启，等你手动开局** (Enabled, waiting for you to start).
2. Start the round yourself with **Play** or **Try Again**. A live round uses one attempt.
3. Keep the game tab visible. Auto Hit turns off at the end of the round. You can also stop it at any time with **关闭自动打击** (Disable Auto Hit). Enable it again before the next round.

The site determines hits, scores, and mint eligibility. Updates to the game's colors, layout, or scoring flow may require a script update. The player handles wallet connection, minting, and signing on the official site.
