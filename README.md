<p align="center"><img src="docs/cover.png" alt="LiveChat: A chat widget for your site and a shared inbox for your team." width="100%"></p>

# LiveChat

**A chat widget for your site and a shared inbox for your team.** Open-source, self-hosted alternative to Intercom / Crisp.

サイトに置くチャットと、チームで使う共有の受信箱です。Intercom・Crispの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/livechat/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/livechat/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Visitor chat** — start a conversation and send messages
- **Inbox** — reply to and manage conversations
- **Inboxes** — create and update inboxes
- **Canned responses** — create and delete replies
- **Knowledge base** — create help articles

### Not built yet

- **AI replies** — no model is connected

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/livechat.git
   cd livechat
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/001_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

   # optional / 任意
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Flivechat&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL&project-name=livechat)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **訪問者チャット**: 会話の開始とメッセージ送信
- **受信箱**: 会話への返信と管理
- **受信箱設定**: 受信箱を作成・更新
- **定型文**: 返信文を作成・削除
- **ヘルプ記事**: 記事を作成

### まだできないこと

- **AIの自動返信**: AIモデルにつながっていません

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/livechat.git
   cd livechat
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/001_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
