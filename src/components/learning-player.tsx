"use client";

import { useRef, useState } from "react";
import { phrases, type Lesson } from "@/data/learning";

function Phrased({ text }: { text: string }) {
  return (
    <>
      {phrases(text).map((part, i) => (
        <span key={i} className="ph">
          {part}
        </span>
      ))}
    </>
  );
}

/** 動画の再生枠と、その下（PCでは横）の動画の一覧。一覧を押すと、枠の動画が切り替わる。 */
export function LearningPlayer({ lessons, locked }: { lessons: Lesson[]; locked: boolean }) {
  const [index, setIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const current = lessons[index];

  const select = (i: number) => {
    setIndex(i);
    // スマホでは一覧が下にあるので、押したら再生枠まで戻す。
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="player">
      <div className="stage" ref={stageRef}>
        <div className="screen">
          {locked ? (
            <div className="soon">
              <span className="soon-no">第1章 {current.no}本目</span>
              <span className="soon-text">無料の会員登録でご覧いただけます</span>
              <a href="#join" className="soon-btn">
                会員登録へ
              </a>
            </div>
          ) : current.src ? (
            // key を変えて、動画を切り替えた時に前の動画の続きから始まらないようにする。
            <video key={current.src} src={current.src} poster={current.poster} controls playsInline preload="metadata" />
          ) : (
            <div className="soon" role="img" aria-label="この動画は準備中です">
              <span className="soon-no">第1章 {current.no}本目</span>
              <span className="soon-text">この動画は準備中です</span>
            </div>
          )}
        </div>
        <p className="now">
          <span className="now-no">第1章 {current.no}本目</span>
          {current.length && <span className="now-len">{current.length}</span>}
        </p>
        <h2 className="now-title">
          <Phrased text={current.title} />
        </h2>
        {current.goal && <p className="now-goal">{current.goal}</p>}
      </div>
      <ol className="lessons" aria-label="第1章の動画">
        {lessons.map((l, i) => (
          <li key={l.no}>
            <button type="button" onClick={() => select(i)} aria-current={i === index ? "true" : undefined}>
              <span className="l-no">{String(l.no).padStart(2, "0")}</span>
              <span className="l-main">
                <span className="l-title">
                  <Phrased text={l.title} />
                </span>
                <span className="l-meta">{locked ? "会員登録で視聴" : l.src ? (l.length ?? "視聴できます") : "準備中"}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
