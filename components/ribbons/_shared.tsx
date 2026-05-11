"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { ReactNode } from "react";

export function cmd(c: string, v?: string) {
  document.execCommand(c, false, v);
}

interface BigBtnProps {
  icon: ReactNode;
  label: string;
  chevron?: boolean;
  onClick?: () => void;
  width?: number;
  iconColor?: string;
  muted?: boolean;
}

export function BigBtn({ icon, label, chevron, onClick, width = 58, iconColor, muted }: BigBtnProps) {
  return (
    <button
      className="rb-btn-lg"
      style={{ width }}
      onClick={onClick}
      disabled={muted}
    >
      <div
        className="h-6 flex items-center justify-center"
        style={{ color: muted ? "#bdbdbd" : iconColor }}
      >
        {icon}
      </div>
      <span
        className="lbl whitespace-pre-line text-center leading-tight"
        style={{ color: muted ? "#bdbdbd" : undefined }}
      >
        {label}
      </span>
      {chevron && (
        <ChevronDown size={10} className="text-word-inkSoft -mt-0.5" />
      )}
    </button>
  );
}

interface SmallBtnProps {
  icon: ReactNode;
  label: string;
  chevron?: boolean;
  onClick?: () => void;
  muted?: boolean;
}

export function SmallBtn({ icon, label, chevron, onClick, muted }: SmallBtnProps) {
  return (
    <button
      className={`rb-btn-sm ${muted ? "muted" : ""}`}
      onClick={onClick}
      disabled={muted}
    >
      <span className="icn">{icon}</span>
      <span>{label}</span>
      {chevron && <ChevronDown size={10} className="text-word-inkSoft" />}
    </button>
  );
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="rb-btn-stack">{children}</div>;
}

export function Divider() {
  return <div className="rb-divider" />;
}

interface NumFieldProps {
  defaultValue?: string;
  width?: number;
}

export function NumField({ defaultValue = "0", width = 84 }: NumFieldProps) {
  return (
    <div className="rb-numfield" style={{ width }}>
      <input defaultValue={defaultValue} />
      <div className="spin">
        <button type="button" aria-label="Aumentar"><ChevronUp size={8} /></button>
        <button type="button" aria-label="Reducir"><ChevronDown size={8} /></button>
      </div>
    </div>
  );
}

interface ComboProps {
  value: string;
  width?: number;
}

export function Combo({ value, width = 120 }: ComboProps) {
  return (
    <button className="rb-combo" style={{ width }}>
      <span className="truncate">{value}</span>
      <ChevronDown size={11} />
    </button>
  );
}

interface CheckProps {
  label: string;
  defaultChecked?: boolean;
}

export function Check({ label, defaultChecked }: CheckProps) {
  return (
    <label className="rb-check">
      <input type="checkbox" defaultChecked={defaultChecked} />
      <span>{label}</span>
    </label>
  );
}

export function RibbonShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-word-ribbon border-b border-word-divider px-2 py-1.5 flex items-stretch overflow-x-auto min-h-[94px]">
      {children}
    </div>
  );
}
