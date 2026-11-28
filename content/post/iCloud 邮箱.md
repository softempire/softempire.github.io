---
title: "iCloud 邮箱"
date: 2026-11-28T09:16:37+08:00
draft: false
---

最稳妥的做法是在 Outlook 里新建一个账户，邮箱地址填你的域名邮箱，登录用户名填 iCloud 主邮箱。这样收信和发信都会以 dingzhiqiang.com 的身份进行。

准备工作
确认这个域名邮箱已在 iCloud 里配置好（iCloud+ 订阅，"设置 → iCloud → 自定义电子邮件域名"），并且在 icloud.com/mail 里能正常收发。
在 account.apple.com 的"登录与安全 → App 专用密码"里生成一个密码，命名为 Outlook。
在 Outlook 中添加（Windows 经典版）
"文件" → "添加账户"，输入 你的名字@dingzhiqiang.com。
点"高级选项"，勾选"让我手动设置我的账户"，选择 IMAP。
填写：
项目 设置
收件服务器 imap.mail.me.com，端口 993，SSL/TLS
发件服务器 smtp.mail.me.com，端口 587，STARTTLS
收件用户名 iCloud 主邮箱完整地址（xxx@icloud.com）
发件用户名 同上（在"更多设置 → 发送服务器"里勾选"我的发送服务器需要身份验证"，使用与收件服务器相同的设置）
密码 App 专用密码
完成后发一封测试邮件，同时检查收件和发件是否正常。
常见问题
新版 Outlook 或 Mac 版：添加时选择 IMAP / 其他邮箱，同样把邮箱地址填成域名邮箱，用户名和密码单独填 iCloud 主邮箱和 App 专用密码。如果新版不允许分开填写，就改用经典版，或先添加 iCloud 主账户，再在新建邮件时手动把"发件人"改成域名地址。
提示认证失败：多半是用户名填成了域名邮箱，或者用了 Apple ID 登录密码，请改成 iCloud 主邮箱地址和 App 专用密码。
发信被拒或被退回：Apple 只允许用已在 iCloud 里配置的地址作为发件人，请确认该地址已出现在 iCloud 邮件的"发件人"别名列表里。
你有多个域名地址：每个都要在 iCloud 里添加。在 Outlook 里可以分别建账户，也可以只建一个，发信时切换"发件人"。
