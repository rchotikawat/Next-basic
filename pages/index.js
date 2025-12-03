import styles from "@/styles/Home.module.css"
import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
export default function Home() {
  return (
    <>
    <Head>
      <title>หน้าแรก | RuangritC</title>
      <mete name="keyword" content="Nextjs,เรียนเขียนโปรแกรม,Javascripts" />
    </Head>
    <div className={styles.container}>
      <h1 className={styles.title}>หน้าแรกของเวปไซต์</h1>
      <Image src="/shopping.svg" width={400} height={400} alt="logo"/>
      <p>ยินดีต้อนรับ</p>
      <Link href="/product" className={styles.btn}>ดูสินค้าทั้งหมด</Link>
    </div>
    </>
  )
}
