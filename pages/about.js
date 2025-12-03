import styles from "@/styles/about.module.css"
import Image from "next/image"
import Head from "next/head"
export default function About(){
return(
    <>
    <Head>
      <title>เกียวกับเรา | RuangritC</title>
      <mete name="keyword" content="Nextjs,เรียนเขียนโปรแกรม,Javascripts" />
    </Head>
    <div className={styles.container}>
      <h1 className={styles.title}>เกียวกับเรา</h1>
      <Image src="/about.svg" width={500} height={500} alt="logo"/>
    </div>
    </>
)
}