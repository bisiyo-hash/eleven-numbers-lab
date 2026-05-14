"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ElevenNumbersLab() {
  return (
    <main className="min-h-screen bg-[#F7F3EA] text-[#0F1D35] selection:bg-[#0F1D35] selection:text-[#F7F3EA]">
      <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-12">
        <div className="text-sm tracking-[0.22em] uppercase">Eleven Numbers Lab</div>
        <div className="hidden gap-8 text-xs tracking-[0.18em] uppercase md:flex">
          <a href="#about" className="transition-opacity hover:opacity-60">About</a>
          <a href="#approach" className="transition-opacity hover:opacity-60">Approach</a>
          <a href="#consultation" className="transition-opacity hover:opacity-60">Consultation</a>
        </div>
      </nav>

      <section className="flex min-h-screen items-center px-6 md:px-12">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-16 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8"
          >
            <p className="mb-8 text-xs tracking-[0.32em] uppercase text-[#9B7A3F]">Private Mathematics Studio</p>
            <h1 className="max-w-5xl text-6xl font-light leading-[0.95] tracking-[-0.06em] md:text-8xl lg:text-[9.5rem]">
              Eleven<br />Numbers<br />Lab
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <p className="mb-6 text-2xl font-light tracking-[-0.03em] md:text-3xl">Mathematics, refined.</p>
            <p className="max-w-sm text-base leading-8 text-[#33405A]">
              수학을 단순히 푸는 것이 아니라, 생각의 구조를 선명하게 설계하는 공간.
            </p>
            <a
              href="#consultation"
              className="mt-10 inline-flex border border-[#0F1D35] px-6 py-4 text-xs tracking-[0.22em] uppercase transition-all hover:bg-[#0F1D35] hover:text-[#F7F3EA]"
            >
              Consultation
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="border-t border-[#D8CCB6] px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.32em] uppercase text-[#9B7A3F]">About</p>
          </div>
          <div className="md:col-span-8">
            <h2 className="max-w-4xl text-4xl font-light leading-tight tracking-[-0.04em] md:text-6xl">
              We believe mathematics is a language of structure and reasoning.
            </h2>
            <p className="mt-10 max-w-2xl text-lg leading-9 text-[#33405A]">
              Eleven Numbers Lab은 깊이 있는 이해와 선명한 사고를 지향합니다. 자세한 프로그램은 학생의 현재 수준과 목표에 따라 개별 상담을 통해 설계합니다.
            </p>
          </div>
        </div>
      </section>

      <section id="approach" className="border-t border-[#D8CCB6] px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.32em] uppercase text-[#9B7A3F]">Approach</p>
          </div>
          <div className="grid gap-8 md:col-span-8 md:grid-cols-3">
            {[
              ["Clarity", "개념을 선명하게 정리합니다."],
              ["Depth", "문제 너머의 구조를 봅니다."],
              ["Discipline", "사고의 과정을 훈련합니다."],
            ].map(([title, text]) => (
              <div key={title} className="border-t border-[#0F1D35] pt-6">
                <h3 className="text-2xl font-light tracking-[-0.03em]">{title}</h3>
                <p className="mt-5 leading-8 text-[#33405A]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="consultation" className="border-t border-[#D8CCB6] px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-xs tracking-[0.32em] uppercase text-[#9B7A3F]">Consultation</p>
          <h2 className="max-w-4xl text-5xl font-light leading-tight tracking-[-0.05em] md:text-7xl">
            Programs and schedules are discussed individually.
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-9 text-[#33405A]">
            <p>
              상담은 요청 시 진행됩니다. 학생의 목표와 현재 상태를 바탕으로 가장 적합한 방향을 함께 정합니다.
            </p>
            <div className="space-y-2 text-base leading-8">
              <p>elevennumberslab@gmail.com</p>
              <p>010-6474-8306</p>
              <p>
                서울특별시 강남구 논현로 168길 49, 201호<br />
                Eleven Numbers Lab
              </p>
            </div>
          </div>
          <a
            href="mailto:elevennumberslab@gmail.com"
            className="mt-12 inline-flex border border-[#0F1D35] px-7 py-4 text-xs tracking-[0.22em] uppercase transition-all hover:bg-[#0F1D35] hover:text-[#F7F3EA]"
          >
            Request Consultation
          </a>
        </div>
      </section>

      <footer className="border-t border-[#D8CCB6] px-6 py-8 md:px-12">
        <div className="flex flex-col justify-between gap-4 text-xs tracking-[0.18em] uppercase text-[#33405A] md:flex-row">
          <span>© Eleven Numbers Lab</span>
          <span>Mathematics, refined.</span>
        </div>
      </footer>
    </main>
  );
}
