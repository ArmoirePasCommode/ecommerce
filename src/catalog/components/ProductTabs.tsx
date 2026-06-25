"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

type Tab = "description" | "specifications";

type ProductTabsProps = {
  description: string;
  specifications: Record<string, string>;
};

export default function ProductTabs({
  description,
  specifications,
}: ProductTabsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab: Tab =
    searchParams.get("tab") === "specifications" ? "specifications" : "description";

  function setTab(tab: Tab) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div>
      <div className="flex border-b border-gray-200 mb-4">
        <button
          onClick={() => setTab("description")}
          className={`px-4 py-2 text-sm font-medium transition-colors -mb-px border-b-2 ${
            activeTab === "description"
              ? "border-gray-900 text-gray-900"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setTab("specifications")}
          className={`px-4 py-2 text-sm font-medium transition-colors -mb-px border-b-2 ${
            activeTab === "specifications"
              ? "border-gray-900 text-gray-900"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Specifications
        </button>
      </div>

      {activeTab === "description" && (
        <p className="text-gray-600 leading-relaxed">{description}</p>
      )}

      {activeTab === "specifications" && (
        <dl className="space-y-2">
          {Object.entries(specifications).map(([key, value]) => (
            <div key={key} className="flex gap-4">
              <dt className="w-40 flex-shrink-0 text-sm font-medium text-gray-700">
                {key}
              </dt>
              <dd className="text-sm text-gray-500">{value}</dd>
            </div>
          ))}
          {Object.keys(specifications).length === 0 && (
            <p className="text-sm text-gray-500">No specifications available.</p>
          )}
        </dl>
      )}
    </div>
  );
}
