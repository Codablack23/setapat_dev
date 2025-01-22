"use client";
import Header from "../cart/components/header";
import { DesignTypeList } from "../components/SearchDesignType";

export default function Page() {
    return (
        <>
          <section className="px-4 min-h-[200vh]">
            <Header title="DESIGN TYPES & CATEGORIES"/>
            <DesignTypeList/>
          </section>
        </>
    )
}



