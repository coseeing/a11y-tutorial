import { Card, Accordion, Link } from "@coseeing/ui"
import { PreparationChecklist } from "./PreparationChecklist.jsx"
import { appPath, practicePath } from "./paths.js"

const ENTRY_NOTE = "入場時請出示報名通知。報到後請依工作人員指引入座。"

export default function RemindersPracticePage({ variant = "" }) {
  return (
    <>
      <h1 className="typography-headline1 m-0 text-teal-700">週末修繕工作坊</h1>
      <Card title="行前提醒" padded>
        <img src={appPath("/wave-demo/celebration.svg")} alt="" width="180" height="48" className="mb-12 h-48 w-auto" />
        <p id="practice-checkin-note" className="typography-body2 m-0" style={{ color: variant === "a" ? "#1f4147" : "#b0b0b0", backgroundColor: "#ffffff" }}>
          請在活動開始前 15 分鐘報到。
        </p>
        <p className="typography-body1 mb-0 mt-12">現場備有工具，請自備要修理的小物。</p>
      </Card>
      <Card title="報到資訊" padded>
        <Accordion
          items={[
            { question: "在哪裡報到？", answer: "請到社區活動中心一樓服務台報到。" },
            { question: "衣物修補場要帶什麼？", answer: "請帶一件乾淨、需要修補的衣物。針線由主辦方提供。" },
          ]}
        />
      </Card>
      <Card title="報名資料" padded><PreparationChecklist variant={variant} /></Card>
      <Card title="入場提醒" padded>
        {variant === "a" ? (
          <p id="practice-entry-note" className="typography-body2 m-0 text-teal-700">{ENTRY_NOTE}</p>
        ) : (
          <img
            id="practice-entry-note"
            src={appPath("/practice/entry-note.png")}
            alt={ENTRY_NOTE}
            width="360"
            height="80"
            className="h-auto max-w-full"
          />
        )}
      </Card>
      <Link href={practicePath(1, variant)} className="typography-body1 self-start underline">回到活動導覽</Link>
    </>
  )
}
