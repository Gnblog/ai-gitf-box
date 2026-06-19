"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

export function ClaimGiftForm() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");

  function claim() {
    if (!name.trim() || !address.trim()) {
      setStatus("请先填写收礼人姓名和收货地址。");
      return;
    }

    setStatus(`已模拟领取：${name.trim()} 的收货信息已提交。`);
  }

  return (
    <section className="grid gap-3 rounded-md bg-mist p-4">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-ink">
        <MapPin size={17} aria-hidden="true" />
        领取收货信息
      </p>
      <input className="field-input" value={name} onChange={(event) => setName(event.target.value)} placeholder="收礼人姓名" />
      <input className="field-input" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="收货地址" />
      <button className="min-h-11 rounded-md bg-coral px-4 py-2.5 text-sm font-bold text-white hover:bg-ink" type="button" onClick={claim}>
        模拟领取
      </button>
      {status ? <p className="text-xs font-semibold text-moss">{status}</p> : null}
    </section>
  );
}
