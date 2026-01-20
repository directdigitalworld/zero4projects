"use client";
import React from "react";
import cn from "@/utils/cn";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useClickOutside } from "@/hooks/useOutsideClick";

interface Props {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right";
  classnames?: {
    trigger?: string;
    dropdown?: string;
  };
}

export default function Dropdown(props: Props) {
  const divRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [openUpward, setOpenUpward] = useState(false);

  useClickOutside(divRef, () => {
    setShowDropdown(false);
  });

  useEffect(() => {
    if (showDropdown && triggerRef.current && divRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const dropdownRect = divRef.current.getBoundingClientRect();
      const alignment = props.align || "left";

      // Check if there's enough space below
      const spaceBelow = window.innerHeight - triggerRect.bottom;
      const spaceAbove = triggerRect.top;
      const dropdownHeight = dropdownRect.height || 250; // Use actual height or estimated max

      // Decide whether to open upward or downward
      const shouldOpenUpward =
        spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
      setOpenUpward(shouldOpenUpward);

      setPosition({
        top: shouldOpenUpward
          ? triggerRect.top + window.scrollY - dropdownHeight - 8 // 8px gap
          : triggerRect.bottom + window.scrollY,
        left:
          alignment === "right"
            ? triggerRect.right + window.scrollX
            : triggerRect.left + window.scrollX,
      });
    }
  }, [showDropdown, props.align]);

  return (
    <div className={cn("inline-block relative", props.className)}>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={() => setShowDropdown(!showDropdown)}
        className={cn("cursor-pointer", props.classnames?.trigger)}
      >
        {props.trigger}
      </div>

      {/* Dropdown menu */}
      {showDropdown &&
        createPortal(
          <div
            style={{
              top: position.top,
              [props.align === "right" ? "right" : "left"]:
                props.align === "right"
                  ? `calc(100vw - ${position.left}px)`
                  : position.left,
              zIndex: 9999,
            }}
            ref={divRef}
            className={cn(
              "absolute bg-card shadow-lg p-3 border border-border rounded-lg w-full max-w-64 text-foreground",
              openUpward ? "mb-2" : "mt-2",
              props.classnames?.dropdown,
            )}
          >
            <div className="-mx-3 max-h-60 overflow-y-auto">
              {React.Children.map(props.children, (child) => {
                if (React.isValidElement(child)) {
                  return React.cloneElement(child as React.ReactElement<any>, {
                    onClick: () => {
                      if ((child.props as any).onClick) {
                        (child.props as any).onClick();
                      }
                      setShowDropdown(false);
                    },
                  });
                }
                return child;
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

// Helper component for dropdown items
export function DropdownItem({
  children,
  icon,
  onClick,
  className,
  disabled,
  style,
  title,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
  title?: string;
}) {
  return (
    <div
      style={style}
      onClick={() => !disabled && onClick && onClick()}
      className={cn(
        "flex items-center space-x-3 hover:bg-card-2 px-4 py-2.5 text-foreground text-sm transition-all duration-150 cursor-pointer",
        className,
      )}
      title={title}
    >
      {icon && <span className="text-foreground">{icon}</span>}
      <span className="w-full">{children}</span>
    </div>
  );
}

// Helper component for dividers
export function DropdownDivider() {
  return <div className="my-1 border-border border-t" />;
}

// Helper component for headers
export function DropdownHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "px-4 py-2 font-semibold text-foreground text-xs uppercase tracking-wide",
        className,
      )}
    >
      {children}
    </div>
  );
}
