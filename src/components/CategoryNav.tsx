'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useLanguage } from '@/contexts/LanguageContext';
import type { SymbolCategory } from '@/data/symbols';
import { cn } from '@/lib/utils';

interface CategoryNavProps {
  activeCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
  categories: SymbolCategory[];
  symbolCounts?: Record<string, number>;
  className?: string;
}

export default function CategoryNav({ 
  activeCategory, 
  onCategoryChange, 
  categories,
  symbolCounts = {},
  className 
}: CategoryNavProps) {
  const { t, language } = useLanguage();
  
  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* 所有分类统一显示 */}
      <div className="space-y-3">
        <div className="flex justify-center">
          <Button
            variant={activeCategory === null ? "default" : "outline"}
            onClick={() => onCategoryChange(null)}
            className="rounded-full px-4 py-2 text-sm cursor-pointer transition-all hover:scale-105 font-medium"
          >
            🌍 {t('categories.all')}
            {symbolCounts.all && (
              <Badge variant="secondary" className="ml-2 px-2 py-0.5 text-xs font-medium">
                {symbolCounts.all}
              </Badge>
            )}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 justify-center w-full">
          {categories.map((category: SymbolCategory) => {
            const label = (language === 'en' && category.name_en) ? category.name_en :
              (language === 'ja' && category.name_ja) ? category.name_ja :
              (t(`categories.${category.id}`) || category.name);
            return (
              <TooltipProvider key={category.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={activeCategory === category.id ? "default" : "outline"}
                      onClick={() => onCategoryChange(category.id)}
                      className="rounded-full w-full justify-between px-4 py-2 text-sm cursor-pointer transition-all hover:scale-105"
                      title={label}
                    >
                      <span className="truncate max-w-[220px]">
                        {label}
                      </span>
                      {symbolCounts[category.id] && (
                        <Badge variant="secondary" className="ml-2 px-2 py-0.5 text-xs">
                          {symbolCounts[category.id]}
                        </Badge>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top" align="center">
                    {label}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          })}
        </div>
      </div>
    </div>
  );
}