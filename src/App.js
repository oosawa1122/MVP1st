import React, { useMemo, useState } from "react";

const css = `
* { box-sizing: border-box; }
body { margin: 0; background: #f4f7fb; color: #0f172a; font-family: system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif; }
.app { min-height: 100vh; padding: 16px; }
.shell { max-width: 1280px; margin: 0 auto; display: grid; gap: 16px; }
.card { background: white; border-radius: 24px; padding: 20px; box-shadow: 0 6px 24px rgba(15,23,42,.08); }
.centerCard { max-width: 820px; margin: 32px auto; }
.title { margin: 0 0 6px; font-size: 28px; font-weight: 900; }
.subtitle { margin: 0 0 20px; color: #64748b; font-size: 14px; line-height: 1.6; }
.label { display: block; margin-bottom: 6px; font-size: 13px; font-weight: 800; color: #475569; }
.input { width: 100%; border: 1px solid #cbd5e1; border-radius: 14px; padding: 11px 12px; font-size: 14px; outline: none; background: white; }
.input:focus { border-color: #334155; box-shadow: 0 0 0 3px rgba(51,65,85,.12); }
.btnRow { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.btn { border: 1px solid #cbd5e1; background: white; color: #0f172a; border-radius: 14px; padding: 10px 14px; font-size: 14px; font-weight: 800; cursor: pointer; }
.btn:hover { background: #f8fafc; }
.btn.primary { background: #0f172a; color: white; border-color: #0f172a; }
.btn.blue { background: #2563eb; color: white; border-color: #2563eb; }
.btn.green { background: #059669; color: white; border-color: #059669; }
.btn.red { color: #dc2626; border-color: #fecaca; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.fileBox { border: 2px dashed #cbd5e1; border-radius: 20px; padding: 24px; text-align: center; background: #f8fafc; }
.previewImg { display: block; width: 100%; max-height: 420px; object-fit: contain; background: white; margin-top: 16px; border: 1px solid #e2e8f0; border-radius: 18px; }
.mainGrid { display: grid; grid-template-columns: minmax(0, 1.45fr) 400px; gap: 16px; align-items: start; }
.drawingHeader { display: flex; justify-content: space-between; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }
.sectionTitle { margin: 0 0 4px; font-size: 20px; font-weight: 900; }
.infoText { color: #64748b; font-size: 13px; margin: 0; }
.canvasWrap { position: relative; min-height: 680px; background: white; border: 1px dashed #94a3b8; border-radius: 24px; overflow: hidden; }
.canvasImage { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: white; }
.canvasHint { position: absolute; top: 12px; left: 12px; z-index: 6; background: rgba(255,255,255,.95); border: 1px solid #e2e8f0; border-radius: 14px; padding: 8px 10px; font-size: 12px; font-weight: 900; box-shadow: 0 6px 16px rgba(15,23,42,.08); }
.point { position: absolute; transform: translate(-50%, -50%); z-index: 5; min-width: 44px; padding: 5px 8px; border-radius: 14px; border: 1px solid #cbd5e1; background: white; color: #0f172a; font-size: 12px; font-weight: 900; cursor: pointer; box-shadow: 0 4px 12px rgba(15,23,42,.12); }
.point.base { background: #059669; color: white; border-color: #059669; }
.point.pendingBase { background: #f59e0b; color: white; border-color: #f59e0b; }
.point.twist { background: #2563eb; color: white; border-color: #2563eb; }
.point.editing { background: #0f172a; color: white; border-color: #0f172a; }
.sideCol { display: grid; gap: 16px; }
.panel { background: white; border-radius: 24px; padding: 16px; box-shadow: 0 6px 24px rgba(15,23,42,.08); }
.panelTitle { margin: 0 0 10px; font-size: 18px; font-weight: 900; }
.muted { font-size: 13px; color: #64748b; line-height: 1.6; }
.smallBox { border-radius: 16px; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; margin-bottom: 12px; }
.confirmBox { border-radius: 18px; padding: 14px; background: #fffbeb; border: 1px solid #fde68a; color: #92400e; margin-bottom: 12px; }
.measureList { display: grid; gap: 8px; max-height: 280px; overflow: auto; margin-top: 10px; }
.measureRow { display: grid; grid-template-columns: 54px 1fr 88px; gap: 8px; align-items: center; border: 1px solid #e2e8f0; border-radius: 16px; padding: 8px; }
.measureBadge { border: 0; background: #f1f5f9; border-radius: 12px; padding: 9px 6px; font-weight: 900; cursor: pointer; }
.diffText { text-align: right; font-size: 13px; font-weight: 900; }
.diffUp { color: #dc2626; }
.diffDown { color: #2563eb; }
.resultBox { border-radius: 20px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; }
.resultBox.ok { color: #065f46; background: #ecfdf5; border-color: #a7f3d0; }
.resultBox.ng { color: #92400e; background: #fffbeb; border-color: #fde68a; }
.resultValue { font-size: 34px; font-weight: 950; margin: 4px 0 10px; }
.empty { padding: 14px; border-radius: 16px; background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; font-size: 13px; font-weight: 800; }
.success { padding: 14px; border-radius: 16px; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; font-size: 13px; font-weight: 800; }
@media (max-width: 1024px) { .mainGrid { grid-template-columns: 1fr; } .canvasWrap { min-height: 520px; } }
`;

function signedMm(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (value === 0) return "0 mm";
  return `${value > 0 ? "+" : ""}${value} mm`;
}

function numOrNull(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function nextId(points) {
  let max = 0;
  points.forEach((p) => {
    const s = String(p.id || "");
    if (s.startsWith("P")) {
      const n = Number(s.slice(1));
      if (Number.isFinite(n)) max = Math.max(max, n);
    }
  });
  return `P${max + 1}`;
}

function safeFileName(text) {
  let result = String(text || "block");
  ["/", ":", "*", "?", "<", ">", "|", " ", "　"].forEach((c) => {
    result = result.split(c).join("_");
  });
  return result || "block";
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [screen, setScreen] = useState("register");
  const [blockCode, setBlockCode] = useState("");
  const [drawingImage, setDrawingImage] = useState(null);
  const [points, setPoints] = useState([]);
  const [editingPointId, setEditingPointId] = useState(null);
  const [draftHeight, setDraftHeight] = useState("");
  const [mode, setMode] = useState("point");
  const [basePointId, setBasePointId] = useState(null);
  const [pendingBaseId, setPendingBaseId] = useState(null);
  const [selectedTwistIds, setSelectedTwistIds] = useState([]);
  const [twistResult, setTwistResult] = useState(null);
  const [threshold, setThreshold] = useState(15);

  const basePoint = useMemo(() => points.find((p) => p.id === basePointId) || null, [points, basePointId]);

  const pointsWithDiff = useMemo(() => {
    return points.map((p) => ({
      ...p,
      diff: basePoint && p.height !== null && basePoint.height !== null ? p.height - basePoint.height : null
    }));
  }, [points, basePoint]);

  const editingPoint = pointsWithDiff.find((p) => p.id === editingPointId) || null;
  const pendingBasePoint = pointsWithDiff.find((p) => p.id === pendingBaseId) || null;

  function registerBlock() {
    if (!blockCode.trim()) {
      alert("船体ブロックの型番号を入力してください。");
      return;
    }
    setScreen("upload");
  }

  function uploadDrawing(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setDrawingImage(String(e.target.result || ""));
    reader.readAsDataURL(file);
  }

  function goInspect() {
    if (!drawingImage) {
      alert("図面画像を登録してください。");
      return;
    }
    setScreen("inspect");
  }

  function resetAll() {
    setScreen("register");
    setBlockCode("");
    setDrawingImage(null);
    setPoints([]);
    setEditingPointId(null);
    setDraftHeight("");
    setMode("point");
    setBasePointId(null);
    setPendingBaseId(null);
    setSelectedTwistIds([]);
    setTwistResult(null);
    setThreshold(15);
  }

  function canvasClick(event) {
    if (mode !== "point") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const id = nextId(points);
    setPoints((prev) => [...prev, { id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, height: null }]);
    setEditingPointId(id);
    setDraftHeight("");
    setTwistResult(null);
  }

  function pointClick(pointId) {
    if (mode === "baseSelect") {
      setPendingBaseId(pointId);
      setEditingPointId(null);
      return;
    }
    if (mode === "twistSelect") {
      setSelectedTwistIds((prev) => {
        if (prev.includes(pointId)) return prev.filter((id) => id !== pointId);
        if (prev.length >= 4) return [prev[1], prev[2], prev[3], pointId];
        return [...prev, pointId];
      });
      return;
    }
    const p = points.find((item) => item.id === pointId);
    setEditingPointId(pointId);
    setDraftHeight(p && p.height !== null ? p.height : "");
  }

  function saveHeight() {
    if (!editingPointId) return;
    const value = numOrNull(draftHeight);
    setPoints((prev) => prev.map((p) => p.id === editingPointId ? { ...p, height: value } : p));
    setEditingPointId(null);
    setDraftHeight("");
    setTwistResult(null);
  }

  function deletePoint() {
    if (!editingPointId) return;
    const id = editingPointId;
    setPoints((prev) => prev.filter((p) => p.id !== id));
    if (basePointId === id) setBasePointId(null);
    if (pendingBaseId === id) setPendingBaseId(null);
    setSelectedTwistIds((prev) => prev.filter((p) => p !== id));
    setEditingPointId(null);
    setDraftHeight("");
    setTwistResult(null);
  }

  function startBaseSelect() {
    if (points.length === 0) {
      alert("測定点がありません。図面上をタップして測定点を追加してください。");
      return;
    }
    setMode("baseSelect");
    setPendingBaseId(null);
    setSelectedTwistIds([]);
    setEditingPointId(null);
    setTwistResult(null);
  }

  function confirmBasePoint() {
    if (!pendingBaseId) return;
    setBasePointId(pendingBaseId);
    setPendingBaseId(null);
    setMode("point");
    setSelectedTwistIds([]);
    setTwistResult(null);
  }

  function cancelBaseSelect() {
    setPendingBaseId(null);
    setMode("point");
  }

  function startTwistSelect() {
    if (!basePointId) {
      alert("先に基準点を設定してください。");
      return;
    }
    setMode("twistSelect");
    setSelectedTwistIds([]);
    setEditingPointId(null);
    setPendingBaseId(null);
    setTwistResult(null);
  }

  function calculateTwist() {
    if (selectedTwistIds.length !== 4) {
      alert("4つの測定点を選択してください。");
      return;
    }
    const selected = selectedTwistIds.map((id) => pointsWithDiff.find((p) => p.id === id)).filter(Boolean);
    if (selected.length !== 4 || selected.some((p) => p.diff === null || p.diff === undefined)) {
      alert("選択した4点の高低差が計算できません。基準点と測定値を確認してください。");
      return;
    }
    const [a, b, c, d] = selected;
    const diagA = a.diff + c.diff;
    const diagB = b.diff + d.diff;
    const twist = Math.abs(diagA - diagB);
    setTwistResult({
      ids: selectedTwistIds,
      diagA,
      diagB,
      twist,
      ok: twist <= threshold,
      diagAFormula: `${a.id}(${signedMm(a.diff)}) + ${c.id}(${signedMm(c.diff)})`,
      diagBFormula: `${b.id}(${signedMm(b.diff)}) + ${d.id}(${signedMm(d.diff)})`
    });
    setMode("point");
  }

  function exportReport() {
    const br = String.fromCharCode(10);
    const lines = [];
    lines.push("船体ブロック 精度検査記録");
    lines.push("==============================");
    lines.push(`型番号: ${blockCode}`);
    lines.push(`作成日時: ${new Date().toLocaleString("ja-JP")}`);
    lines.push(`基準点: ${basePoint ? basePoint.id : "未設定"}`);
    lines.push(`ねじれ許容値: ${threshold} mm`);
    lines.push("");
    lines.push("測定点一覧");
    lines.push("------------------------------");
    pointsWithDiff.forEach((p) => lines.push(`${p.id} 実測 ${p.height ?? "—"} mm 高低差 ${signedMm(p.diff)}`));
    lines.push("");
    lines.push("ねじれ判定");
    lines.push("------------------------------");
    if (twistResult) {
      lines.push(`選択4点: ${twistResult.ids.join(", ")}`);
      lines.push(`対角A: ${twistResult.diagAFormula} = ${twistResult.diagA} mm`);
      lines.push(`対角B: ${twistResult.diagBFormula} = ${twistResult.diagB} mm`);
      lines.push(`ねじれ量: ${twistResult.twist} mm`);
      lines.push(`判定: ${twistResult.ok ? "OK" : "要精査"}`);
    } else {
      lines.push("未計算");
    }
    downloadText(`${safeFileName(blockCode)}_inspection_report.txt`, lines.join(br));
  }

  if (screen === "register") {
    return (
      <div className="app">
        <style>{css}</style>
        <div className="card centerCard">
          <h1 className="title">船体ブロック測定アプリ</h1>
          <p className="subtitle">船体ブロックの型番号を入力して、検査用の図面画像登録に進みます。</p>
          <label className="label">船体ブロック型番号</label>
          <input className="input" value={blockCode} onChange={(e) => setBlockCode(e.target.value)} placeholder="例：B-102" />
          <div className="btnRow" style={{ marginTop: 16 }}>
            <button className="btn primary" onClick={registerBlock}>登録して次へ</button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === "upload") {
    return (
      <div className="app">
        <style>{css}</style>
        <div className="card centerCard">
          <h1 className="title">図面画像登録</h1>
          <p className="subtitle">型番号: <b>{blockCode}</b></p>
          <div className="fileBox">
            <div style={{ fontWeight: 900, marginBottom: 6 }}>図面画像を登録してください</div>
            <div className="muted">保存済みの画像ファイルを選択して登録します。</div>
            <div className="btnRow" style={{ justifyContent: "center", marginTop: 14 }}>
              <label className="btn primary">
                画像を選択して登録
                <input style={{ display: "none" }} type="file" accept="image/*" onChange={uploadDrawing} />
              </label>
            </div>
          </div>
          {drawingImage ? <div><div className="success" style={{ marginTop: 16 }}>図面画像を登録しました。この画像で測定画面に進めます。</div><img className="previewImg" src={drawingImage} alt="図面プレビュー" /></div> : null}
          <div className="btnRow" style={{ marginTop: 16 }}>
            <button className="btn" onClick={() => setScreen("register")}>戻る</button>
            <button className="btn primary" onClick={goInspect} disabled={!drawingImage}>測定画面へ進む</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <style>{css}</style>
      <div className="shell">
        <div className="mainGrid">
          <div className="card">
            <div className="drawingHeader">
              <div>
                <h2 className="sectionTitle">図面測定</h2>
                <p className="infoText">型番号: <b>{blockCode}</b></p>
              </div>
              <div className="btnRow">
                <button className={mode === "point" ? "btn primary" : "btn"} onClick={() => { setMode("point"); setPendingBaseId(null); setSelectedTwistIds([]); }}>測定点入力</button>
                <button className={mode === "baseSelect" ? "btn green" : "btn"} onClick={startBaseSelect}>基準点を設定</button>
                <button className={mode === "twistSelect" ? "btn blue" : "btn"} onClick={startTwistSelect} disabled={!basePointId}>4点指定</button>
                <button className="btn" onClick={exportReport}>記録出力</button>
                <button className="btn red" onClick={resetAll}>最初から</button>
              </div>
            </div>

            <div className="canvasWrap" onClick={canvasClick}>
              <img className="canvasImage" src={drawingImage} alt="図面" />
              <div className="canvasHint">
                {mode === "point" && "図面をタップして測定点を追加"}
                {mode === "baseSelect" && "基準点にしたい測定点をタップ"}
                {mode === "twistSelect" && "ねじれ計算に使う4点をタップ"}
              </div>
              {pointsWithDiff.map((p) => {
                const classes = ["point"];
                if (p.id === editingPointId) classes.push("editing");
                if (p.id === basePointId) classes.push("base");
                if (p.id === pendingBaseId) classes.push("pendingBase");
                if (selectedTwistIds.includes(p.id)) classes.push("twist");
                const label = basePointId && p.diff !== null ? signedMm(p.diff) : p.height !== null ? `${p.height}` : "—";
                return <button key={p.id} className={classes.join(" ")} style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={(e) => { e.stopPropagation(); pointClick(p.id); }}>{p.id} {label}</button>;
              })}
            </div>
          </div>

          <div className="sideCol">
            <div className="panel">
              <h3 className="panelTitle">測定点編集</h3>
              {editingPoint ? (
                <div className="smallBox">
                  <div style={{ fontWeight: 900, marginBottom: 8 }}>選択中: {editingPoint.id}</div>
                  <label className="label">測定値 mm</label>
                  <input className="input" type="number" value={draftHeight} onChange={(e) => setDraftHeight(e.target.value)} placeholder="例：365" />
                  <div className="btnRow" style={{ marginTop: 12 }}>
                    <button className="btn primary" onClick={saveHeight}>保存</button>
                    <button className="btn red" onClick={deletePoint}>この点を削除</button>
                    <button className="btn" onClick={() => { setEditingPointId(null); setDraftHeight(""); }}>閉じる</button>
                  </div>
                </div>
              ) : <div className="empty">図面上の測定点を選択すると、ここで測定値の入力や削除ができます。</div>}

              <div className="measureList">
                {pointsWithDiff.map((p) => {
                  let diffClass = "";
                  if (p.diff > 0) diffClass = "diffUp";
                  if (p.diff < 0) diffClass = "diffDown";
                  return (
                    <div className="measureRow" key={p.id}>
                      <button className="measureBadge" onClick={() => pointClick(p.id)}>{p.id}</button>
                      <input className="input" type="number" value={p.height ?? ""} placeholder="測定値" onChange={(e) => { const n = numOrNull(e.target.value); setPoints((prev) => prev.map((item) => item.id === p.id ? { ...item, height: n } : item)); setTwistResult(null); }} />
                      <div className={`diffText ${diffClass}`}>{basePointId ? signedMm(p.diff) : p.height ?? "—"}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel">
              <h3 className="panelTitle">基準点・ねじれ判定</h3>
              {mode === "baseSelect" && pendingBasePoint ? (
                <div className="confirmBox">
                  <div style={{ fontWeight: 900, marginBottom: 8 }}>{pendingBasePoint.id} を基準点にしますか？</div>
                  <div className="muted" style={{ marginBottom: 10 }}>測定値: {pendingBasePoint.height ?? "未入力"} mm</div>
                  <div className="btnRow">
                    <button className="btn green" onClick={confirmBasePoint}>はい、基準点にする</button>
                    <button className="btn" onClick={() => setPendingBaseId(null)}>選び直す</button>
                  </div>
                </div>
              ) : null}
              {mode === "baseSelect" && !pendingBasePoint ? (
                <div className="confirmBox">
                  <b>基準点設定中です。</b><br />図面上または一覧の測定点をタップしてください。
                  <div className="btnRow" style={{ marginTop: 10 }}><button className="btn" onClick={cancelBaseSelect}>基準点設定をやめる</button></div>
                </div>
              ) : null}

              <div className="smallBox"><div className="label">現在の基準点</div><div style={{ fontWeight: 900 }}>{basePoint ? `${basePoint.id}（${basePoint.height ?? "未入力"} mm）` : "未設定"}</div></div>
              <div className="smallBox"><label className="label">ねじれ許容値 mm</label><input className="input" type="number" value={threshold} onChange={(e) => setThreshold(Number(e.target.value) || 0)} /></div>
              <div className="smallBox"><div className="label">選択4点</div><div style={{ fontWeight: 900 }}>{selectedTwistIds.length ? selectedTwistIds.join(" → ") : "未選択"}</div></div>

              {mode === "twistSelect" ? (
                <div className="btnRow" style={{ marginBottom: 12 }}>
                  <button className="btn blue" onClick={calculateTwist} disabled={selectedTwistIds.length !== 4}>決定してねじれ計算</button>
                  <button className="btn" onClick={() => { setMode("point"); setSelectedTwistIds([]); }}>4点指定をやめる</button>
                </div>
              ) : null}

              {twistResult ? (
                <div className={`resultBox ${twistResult.ok ? "ok" : "ng"}`}>
                  <div style={{ fontWeight: 900 }}>ねじれ量</div>
                  <div className="resultValue">{twistResult.twist} mm</div>
                  <div style={{ fontSize: 13, lineHeight: 1.8 }}>
                    <div>対角A: {twistResult.diagAFormula} = <b>{twistResult.diagA} mm</b></div>
                    <div>対角B: {twistResult.diagBFormula} = <b>{twistResult.diagB} mm</b></div>
                    <div style={{ marginTop: 8, fontWeight: 900 }}>判定: {twistResult.ok ? "OK / 納品可能" : "要精査 / 再確認"}</div>
                  </div>
                </div>
              ) : <div className="empty">基準点を設定後、4点を指定してねじれ計算を行います。</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
