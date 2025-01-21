"use client";

import OutLinedButton from "@/components/custom/OutLinedButton";
import { useRouter } from "next/navigation";

const ContactUsBtn = () => {
  const router = useRouter();

  return (
    <OutLinedButton
      name={"Contact Us"}
      onClick={() => {
        router.push("contact-us");
      }}
    />
  );
};

export default ContactUsBtn;
