"use client";

import Section from "@/components/ui/Section";

export default function Concept() {
  return (
    <Section id="concept" className="bg-off-white text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <span className="text-gold tracking-[0.2em] text-xs uppercase font-medium">
          Our Concept
        </span>
        <h2 className="text-3xl md:text-4xl font-light tracking-widest leading-relaxed">
          湖畔の静寂に包まれる
          <br />
          プライベートな隠れ家
        </h2>
        <div className="w-12 h-[1px] bg-charcoal/30 mx-auto" />
        <p className="text-charcoal/80 leading-loose font-light text-sm md:text-base">
          目の前に広がるのは、雄大な諏訪湖と南アルプスの山々。
          <br />
          一日一組限定のプライベートヴィラで、
          <br />
          誰にも邪魔されない至福の時間をお過ごしください。
        </p>
      </div>
    </Section>
  );
}
