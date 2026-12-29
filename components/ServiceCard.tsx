"use client";

import Link from "next/link";
import { useState } from "react";
import { useVerdancy } from "@verdancy/sdk/react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Hammer,
  LucideIcon,
  MessageSquare,
  Users,
} from "lucide-react";
import type { Service } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  Users,
  MessageSquare,
  Briefcase,
  Hammer,
};

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { track } = useVerdancy();
  const Icon = iconMap[service.iconName];

  const handleToggle = () => {
    if (!isExpanded && service.openedEvent) track(service.openedEvent);
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <button
        onClick={handleToggle}
        className="w-full p-6 text-left flex items-start gap-4"
        aria-expanded={isExpanded}
      >
        <div className="p-3 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon size={24} className="text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">
            {service.title}
          </h3>
          <p className="mt-1 text-gray-600 text-sm">{service.whoFor}</p>
          {service.priceSummary && (
            <p className="mt-2 text-sm font-medium text-gray-700">
              {service.priceSummary}
            </p>
          )}
        </div>
        <div className="flex-shrink-0 mt-1">
          {isExpanded ? (
            <ChevronUp size={20} className="text-gray-400" />
          ) : (
            <ChevronDown size={20} className="text-gray-400" />
          )}
        </div>
      </button>

      {/* Outside the button: a link can't sit inside one. */}
      {service.link && (
        <div className="-mt-3 pb-6 pl-[5.5rem] pr-6">
          <Link
            href={service.link.href}
            className="inline-flex items-center text-sm font-medium text-accent hover:underline"
          >
            {service.link.label}
            <ArrowRight size={16} className="ml-1" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Always in the page, so search engines can read it while it's closed. */}
      <div hidden={!isExpanded} className="px-6 pb-6 border-t border-gray-100">
        <div className="pt-4 space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              When it makes sense
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              {service.whenItMakesSense}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Typical engagement
            </h4>
            <p className="mt-1 text-sm text-gray-600">{service.engagement}</p>
          </div>
          {service.pricing && (
            <div>
              <h4 className="text-sm font-medium text-gray-900">Pricing</h4>
              <p className="mt-1 text-sm text-gray-600">{service.pricing}</p>
              {service.pricingSource && (
                <a
                  href={service.pricingSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs text-gray-500 underline hover:text-accent"
                >
                  {service.pricingSource.label}
                </a>
              )}
            </div>
          )}
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              What&apos;s included
            </h4>
            <ul className="mt-2 space-y-1">
              {service.included.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-600 flex items-start gap-2"
                >
                  <span className="text-accent mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
