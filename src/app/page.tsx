import styles from "./page.module.css";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function Home() {
  let supabaseStatus = "未连接（请先配置环境变量）";

  try {
    const supabase = await getSupabaseServerClient();
    const { error } = await supabase.auth.getSession();
    supabaseStatus = error ? `连接异常：${error.message}` : "已连接";
  } catch (error) {
    supabaseStatus =
      error instanceof Error ? `连接异常：${error.message}` : "连接异常";
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>项目已初始化（Next.js + Supabase + Vercel）</h1>
          <p>
            Supabase 当前状态：<strong>{supabaseStatus}</strong>
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://supabase.com/dashboard/project/_/settings/api"
            target="_blank"
            rel="noopener noreferrer"
          >
            配置 Supabase API
          </a>
          <a
            className={styles.secondary}
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            发布到 Vercel
          </a>
        </div>
      </main>
    </div>
  );
}
