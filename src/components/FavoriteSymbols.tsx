'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Symbol } from '@/data/symbols';
import { cn } from '@/lib/utils';
import { useFavoritesStore } from '@/store/favoritesStore';
import { Heart, Star, Trash2 } from 'lucide-react';
import { memo, useCallback } from 'react';
import SymbolCard from './SymbolCard';

interface FavoriteSymbolsProps {
  className?: string;
  onSymbolSelect?: (symbol: Symbol) => void;
}

function FavoriteSymbols({ className }: FavoriteSymbolsProps) {
  const { t } = useLanguage();
  const { favorites, removeFromFavorites } = useFavoritesStore();

  // 避免未使用变量警告（保留接口完整性）
  // onSymbolSelect 参数保留用于未来扩展

  // 清空所有常用符号
  const clearAllFavorites = useCallback(() => {
    // 逐个删除所有收藏
    [...favorites].forEach((fav) => removeFromFavorites(fav.id));
  }, [favorites, removeFromFavorites]);

  // 检查是否为常用符号（保留用于未来功能扩展）
  // const isFavorite = (symbolId: string) => {
  //   return favorites.some(fav => fav.id === symbolId);
  // };

  // 快速复制保留（供未来扩展），当前使用可复用的 SymbolCard 统一样式
  // 统一使用 SymbolCard 的交互，不再在此处处理快速复制

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            {t('sections.favorites.title')}
            <Badge
              variant="secondary"
              className="ml-2"
            >
              {favorites.length}
            </Badge>
          </CardTitle>
          {favorites.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFavorites}
              className="text-red-500 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              {t('favorites.clear')}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {favorites.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-lg mb-2">{t('favorites.empty')}</p>
            <p className="text-sm">{t('favorites.emptyDesc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-3">
            {favorites.map((symbol) => (
              <SymbolCard
                key={symbol.id}
                symbol={symbol}
                size="compact"
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// 使用React.memo包装组件，避免不必要的重渲染
export default memo(FavoriteSymbols);

// useFavorites hook已移至 @/store/favoritesStore
