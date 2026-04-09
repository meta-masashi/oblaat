import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "利用規約 — オブラートAI",
  description: "オブラートAIの利用規約。サービスのご利用条件について。",
};

export default function TermsOfService() {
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
          利用規約
        </h1>
        <p className="text-[14px] text-text-muted mb-8">
          最終更新日: 2026年4月6日
        </p>

        <div className="space-y-8 text-[15px] text-text-secondary leading-[1.8]">
          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第1条（適用）
            </h2>
            <p>
              本規約は、株式会社HACHI（HACHI.inc、以下「当社」）が提供するオブラートAI（以下「本サービス」）の利用に関する条件を定めるものです。
              ユーザーは本サービスを利用することにより、本規約に同意したものとみなします。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第2条（サービス内容）
            </h2>
            <p>
              本サービスは、ユーザーが入力したテキストをAI（人工知能）を用いてビジネスメール文面に変換するサービスです。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>無料プラン: 1日あたり5回までの変換が可能です。</li>
              <li>生成される文面は3つのトーン（やわらかめ/標準/しっかりめ）で提供されます。</li>
              <li>有料プランは今後提供予定です。提供開始時に別途料金・条件を定めます。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第3条（AI生成物に関する免責）
            </h2>
            <p>
              本サービスが生成するメール文面はAIによる自動生成であり、以下の点をご了承ください。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong>正確性の不保証:</strong>{" "}
                生成されたメール文面の正確性、適切性、完全性について当社は保証しません。
              </li>
              <li>
                <strong>利用者の責任:</strong>{" "}
                生成された文面を実際のメールに使用する場合、送信前にユーザー自身が内容を確認・編集してください。
              </li>
              <li>
                <strong>損害の免責:</strong>{" "}
                生成された文面の使用により生じた損害（取引上の損失、信用毀損、精神的損害等を含む）について、
                当社は一切の責任を負いません。
              </li>
              <li>
                <strong>法的効力の不保証:</strong>{" "}
                生成された文面は法的助言や契約書の代替ではありません。法的な効力を必要とする文書には使用しないでください。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第4条（禁止事項）
            </h2>
            <p>ユーザーは、本サービスの利用にあたり、以下の行為を行ってはなりません。</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>法令または公序良俗に違反する目的での利用</li>
              <li>犯罪行為に関連する利用（脅迫、詐欺、ハラスメント等のメール生成）</li>
              <li>他者の権利を侵害する目的での利用</li>
              <li>本サービスのシステムに対する不正アクセスまたは妨害行為</li>
              <li>レートリミットの迂回を目的とした行為</li>
              <li>本サービスのAPIへの直接的なアクセス（許可されたUI以外からの利用）</li>
              <li>本サービスを利用した自動化ツールやボットの構築</li>
              <li>個人を特定できる第三者の情報（氏名、連絡先等）を含むテキストの入力</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第5条（知的財産権）
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                本サービスのUI、デザイン、マスコットキャラクター、ソースコードの著作権は当社に帰属します。
              </li>
              <li>
                AIが生成したメール文面の著作権は、現行法の解釈に基づきユーザーに帰属するものとします。
                ただし、当社は生成物の利用に関して一切の責任を負いません。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第6条（サービスの変更・停止）
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                当社は、事前の通知なく本サービスの内容を変更、または提供を停止・終了することができます。
              </li>
              <li>
                サービスの変更・停止により生じた損害について、当社は一切の責任を負いません。
              </li>
              <li>
                無料利用回数の変更、機能の追加・削除は当社の裁量により行います。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第7条（第三者サービスの利用）
            </h2>
            <p>
              本サービスは、以下の第三者サービスを利用しています。
              各サービスの利用規約・プライバシーポリシーもあわせてご確認ください。
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>OpenAI API — テキスト生成エンジン</li>
              <li>Vercel — ホスティングプラットフォーム</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第8条（損害賠償の制限）
            </h2>
            <p>
              当社は、本サービスの利用または利用不能により生じた損害について、
              当社の故意または重大な過失による場合を除き、一切の責任を負いません。
              有料プラン提供開始後も、損害賠償の上限は当該ユーザーが直近1ヶ月に支払った利用料金を上限とします。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第9条（準拠法・管轄）
            </h2>
            <p>
              本規約の解釈は日本法に準拠します。
              本サービスに関する紛争については、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第10条（規約の変更）
            </h2>
            <p>
              当社は、必要に応じて本規約を変更できるものとします。
              変更後の規約は本ページに掲載した時点で効力を生じます。
              重要な変更がある場合は、サービス内での通知を行います。
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-text-primary mb-3">
              第11条（お問い合わせ）
            </h2>
            <p>
              本規約に関するお問い合わせは、以下までご連絡ください。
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
