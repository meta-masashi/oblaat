import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー — オブラートAI",
  description: "オブラートAIのプライバシーポリシー。個人情報の取り扱いについて。",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-[720px] mx-auto px-4 md:px-6 py-12">
        <Link
          href="/"
          className="text-[14px] text-accent-primary hover:underline mb-8 inline-block"
        >
          ← トップに戻る
        </Link>

        <h1 className="text-[28px] font-semibold text-text-primary mb-2">
          プライバシーポリシー
        </h1>
        <p className="text-[14px] text-text-muted mb-8">
          最終更新日: 2026年4月6日
        </p>

        <div className="space-y-8 text-[15px] text-text-secondary leading-[1.8]">
          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              1. 事業者情報
            </h2>
            <p>
              サービス名: オブラートAI<br />
              運営: 株式会社HACHI（HACHI.inc）<br />
              お問い合わせ: info@hachi-wellnesshack.com
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              2. 収集する情報
            </h2>
            <p>当サービスは、以下の情報を取得します。</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong>入力テキスト:</strong>{" "}
                変換のためにユーザーが入力した文章。サーバーには保存しません。
              </li>
              <li>
                <strong>IPアドレス:</strong>{" "}
                1日あたりの無料利用回数を管理するために一時的に参照します。サーバーのメモリ上にのみ保持し、永続的に保存しません。
              </li>
              <li>
                <strong>ローカルストレージ:</strong>{" "}
                テーマ設定（ライト/ダークモード）および有料プランCTAのクリック回数をブラウザ内に保存します。サーバーには送信しません。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              3. 第三者へのデータ送信（OpenAI）
            </h2>
            <p>
              変換機能を利用する際、入力テキストは米国OpenAI社のAPIに送信されます。
              これはビジネスメール文面を生成するために必要な処理です。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                OpenAI APIに送信されたデータは、OpenAI社のAPI利用規約に基づき処理されます。
              </li>
              <li>
                OpenAI社はAPIを通じて送信されたデータをモデルの学習には使用しません（API Data Usage Policy）。
              </li>
              <li>
                OpenAI社は不正利用監視のため、APIデータを最大30日間保持する場合があります。
              </li>
              <li>
                詳細はOpenAI社のプライバシーポリシー（https://openai.com/privacy）をご確認ください。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              4. データの保存・保持期間
            </h2>
            <table className="w-full text-[14px] border-collapse mt-2">
              <thead>
                <tr className="border-b border-border-default">
                  <th className="text-left py-2 pr-4 font-medium text-text-primary">データ</th>
                  <th className="text-left py-2 pr-4 font-medium text-text-primary">保存場所</th>
                  <th className="text-left py-2 font-medium text-text-primary">保持期間</th>
                </tr>
              </thead>
              <tbody className="text-text-secondary">
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4">入力テキスト</td>
                  <td className="py-2 pr-4">サーバー非保存</td>
                  <td className="py-2">処理完了後即破棄</td>
                </tr>
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4">IPアドレス</td>
                  <td className="py-2 pr-4">サーバーメモリ</td>
                  <td className="py-2">サーバー再起動時にリセット</td>
                </tr>
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4">テーマ設定</td>
                  <td className="py-2 pr-4">ブラウザ（localStorage）</td>
                  <td className="py-2">ユーザーが削除するまで</td>
                </tr>
                <tr className="border-b border-border-default">
                  <td className="py-2 pr-4">CTAクリック数</td>
                  <td className="py-2 pr-4">ブラウザ（localStorage）</td>
                  <td className="py-2">ユーザーが削除するまで</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">OpenAI送信データ</td>
                  <td className="py-2 pr-4">OpenAI社サーバー</td>
                  <td className="py-2">最大30日（OpenAI規約準拠）</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              5. 利用目的
            </h2>
            <p>取得した情報は、以下の目的にのみ使用します。</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>ビジネスメール文面の生成（コア機能）</li>
              <li>1日あたりの無料利用回数の管理</li>
              <li>UIテーマの保持（ユーザー体験の向上）</li>
              <li>サービス改善のための利用状況の把握</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              6. ユーザーの権利
            </h2>
            <p>
              個人情報保護法に基づき、ユーザーは以下の権利を有します。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong>開示請求:</strong> 当サービスが保持するご自身の情報の開示を請求できます。
              </li>
              <li>
                <strong>訂正・削除請求:</strong> 情報の訂正または削除を請求できます。
              </li>
              <li>
                <strong>利用停止請求:</strong> 情報の利用停止を請求できます。
              </li>
              <li>
                <strong>ローカルデータの削除:</strong>{" "}
                ブラウザの設定からlocalStorageを削除することで、端末内の全データを消去できます。
              </li>
            </ul>
            <p className="mt-2">
              上記の請求は info@hachi-wellnesshack.com までご連絡ください。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              7. 入力時の注意事項
            </h2>
            <p>
              本サービスでは、入力テキストが第三者（OpenAI社）に送信されます。
              以下の情報は入力しないでください。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>個人を特定できる情報（氏名、住所、電話番号、メールアドレス等）</li>
              <li>金融情報（クレジットカード番号、口座番号等）</li>
              <li>医療・健康情報</li>
              <li>機密情報（パスワード、契約内容の詳細等）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              8. Cookie・トラッキングについて
            </h2>
            <p>
              当サービスはCookieを使用しません。localStorageのみを使用し、
              テーマ設定およびCTAクリック計測の目的で利用しています。
              外部の広告トラッカーやアクセス解析ツールは導入していません。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              9. ポリシーの変更
            </h2>
            <p>
              本ポリシーは、法令の改正やサービス内容の変更に伴い、
              事前の通知なく更新される場合があります。
              最新のポリシーは本ページに掲載します。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              10. お問い合わせ
            </h2>
            <p>
              プライバシーに関するお問い合わせは、以下までご連絡ください。
            </p>
            <p className="mt-2">
              株式会社HACHI（HACHI.inc）<br />
              メール: info@hachi-wellnesshack.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
