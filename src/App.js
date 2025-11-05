import React, { useState } from "react";
import "./App.css";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

export default function App() {
  const [form, setForm] = useState({
    workVigorousDays: 0,
    workVigorousMin: 0,
    workModerateDays: 0,
    workModerateMin: 0,
    transportDays: 0,
    transportMin: 0,
    leisureVigorousDays: 0,
    leisureVigorousMin: 0,
    leisureModerateDays: 0,
    leisureModerateMin: 0,
    age: "",
    sex: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const calculateGPAQ = () => {

    const workVigorous = form.workVigorousDays * form.workVigorousMin * 8;
    const workModerate = form.workModerateDays * form.workModerateMin * 4;
    const transport = form.transportDays * form.transportMin * 4;
    const leisureVigorous = form.leisureVigorousDays * form.leisureVigorousMin * 8;
    const leisureModerate = form.leisureModerateDays * form.leisureModerateMin * 4;

    const totalMETs =
      workVigorous + workModerate + transport + leisureVigorous + leisureModerate;

    let category = "낮음";
    if (totalMETs >= 3000) category = "높음";
    else if (totalMETs >= 600) category = "중간";

    const res = {
      workVigorous,
      workModerate,
      transport,
      leisureVigorous,
      leisureModerate,
      totalMETs,
      category,
    };
    setResult(res);
    return res;
  };

  /*

  const saveToFirebase = async () => {
    const res = calculateGPAQ();
    setLoading(true);
    try {
      await addDoc(collection(db, "gpaq_results"), {
        ...form,
        ...res,
        createdAt: new Date(),
      });
      alert("Firebase에 저장되었습니다 ✅");
    } catch (err) {
      alert("저장 중 오류 발생 ❌: " + err.message);
    }
    setLoading(false);
  };
  */

  return (
    <div className="container">
      <h1>GPAQ 신체활동량 계산기</h1>

      <section className="section">
        <h2>기본 정보</h2>
        <div className="grid">
          <input
            type="number"
            placeholder="나이"
            value={form.age}
            onChange={(e) => handleChange("age", e.target.value)}
          />
          <select
            value={form.sex}
            onChange={(e) => handleChange("sex", e.target.value)}
          >
            <option value="">성별 선택</option>
            <option value="남성">남성</option>
            <option value="여성">여성</option>
          </select>
        </div>
      </section>

      <section className="section">
        <h2>일과 관련된 활동</h2>
        <div className="grid">
          <label>고강도 일수</label>
          <input
            type="number"
            value={form.workVigorousDays}
            onChange={(e) => handleChange("workVigorousDays", e.target.value)}
          />
          <label>고강도 분</label>
          <input
            type="number"
            value={form.workVigorousMin}
            onChange={(e) => handleChange("workVigorousMin", e.target.value)}
          />

          <label>중강도 일수</label>
          <input
            type="number"
            value={form.workModerateDays}
            onChange={(e) => handleChange("workModerateDays", e.target.value)}
          />
          <label>중강도 분</label>
          <input
            type="number"
            value={form.workModerateMin}
            onChange={(e) => handleChange("workModerateMin", e.target.value)}
          />
        </div>
      </section>

      <section className="section">
        <h2>장소 이동 시 활동</h2>
        <div className="grid">
          <label>일수</label>
          <input
            type="number"
            value={form.transportDays}
            onChange={(e) => handleChange("transportDays", e.target.value)}
          />
          <label>분</label>
          <input
            type="number"
            value={form.transportMin}
            onChange={(e) => handleChange("transportMin", e.target.value)}
          />
        </div>
      </section>

      <section className="section">
        <h2>여가활동</h2>
        <div className="grid">
          <label>고강도 일수</label>
          <input
            type="number"
            value={form.leisureVigorousDays}
            onChange={(e) => handleChange("leisureVigorousDays", e.target.value)}
          />
          <label>고강도 분</label>
          <input
            type="number"
            value={form.leisureVigorousMin}
            onChange={(e) => handleChange("leisureVigorousMin", e.target.value)}
          />

          <label>중강도 일수</label>
          <input
            type="number"
            value={form.leisureModerateDays}
            onChange={(e) => handleChange("leisureModerateDays", e.target.value)}
          />
          <label>중강도 분</label>
          <input
            type="number"
            value={form.leisureModerateMin}
            onChange={(e) => handleChange("leisureModerateMin", e.target.value)}
          />
        </div>
      </section>

      <div className="buttons">
        <button onClick={calculateGPAQ}>결과 계산</button>

      </div>

      {result && (
        <div className="result">
          <h2>결과 요약</h2>
          <p>업무 고강도: {result.workVigorous} METs/주</p>
          <p>업무 중강도: {result.workModerate} METs/주</p>
          <p>이동 시 활동: {result.transport} METs/주</p>
          <p>여가 고강도: {result.leisureVigorous} METs/주</p>
          <p>여가 중강도: {result.leisureModerate} METs/주</p>
          <p>
            <strong>총합: {result.totalMETs} METs/주</strong>
          </p>
          <p>
            <strong>활동 수준: {result.category}</strong>
          </p>
        </div>
      )}
    </div>
  );
}
