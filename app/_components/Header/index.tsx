import classes from "@/app/_styles/Header.module.css";
import Link from "next/link";
export const Header = () => {
  return (
    <header className={classes.header}>
      <Link href="/" className={classes.headerLink}>
        BLOG
      </Link>
      <Link href="/contact" className={classes.headerLink}>
        お問合せ
      </Link>
    </header>
  );
};
