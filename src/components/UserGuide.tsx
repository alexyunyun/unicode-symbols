'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  BookOpen,
  ChevronDown,
  Copy,
  Eye,
  Keyboard,
  MousePointer,
  Star,
} from 'lucide-react';

export default function UserGuide() {
  const { t, tArray } = useLanguage();
  return (
    <div className="space-y-6">
      {/* 快速入门 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-500" />
            {t('guide.quickStart.title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">
                {t('guide.quickStart.search.title')}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {tArray('guide.quickStart.search.items').map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">
                {t('guide.quickStart.category.title')}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {tArray('guide.quickStart.category.items').map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 概览与工作流 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-cyan-600" />
            {t('guide.overview.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">
            {t('guide.overview.desc')}
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {tArray('guide.overview.items').map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 复制功能说明 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Copy className="h-5 w-5 text-green-500" />
            {t('guide.copy.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <MousePointer className="h-4 w-4" />
                {t('guide.copy.quick.title')}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t('guide.copy.quick.desc')}
              </p>
              <div className="bg-muted p-3 rounded-lg">
                <code className="text-sm">{t('guide.copy.quick.code')}</code>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <ChevronDown className="h-4 w-4" />
                {t('guide.copy.format.title')}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t('guide.copy.format.desc')}
              </p>
              <div className="space-y-1">
                <Badge variant="outline" className="text-xs">
                  {t('copy.unicode')}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {t('copy.html')}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {t('copy.css')}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {t('copy.latex')}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Keyboard className="h-4 w-4" />
                {t('guide.copy.batch.title')}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t('guide.copy.batch.desc')}
              </p>
              <div className="bg-muted p-3 rounded-lg">
                <code className="text-sm">{t('guide.copy.batch.code')}</code>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
              {t('guide.copy.formats.title')}
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              {tArray('guide.copy.formats.items').map((item, index) => (
                <div key={index}>• {item}</div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                {t('guide.copy.formats.notes.title')}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                {tArray('guide.copy.formats.notes.items').map((item, index) => (
                  <div key={index}>• {item}</div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 常用符号功能 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            {t('guide.favorites.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold">
                  {t('guide.favorites.add.title')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('guide.favorites.add.desc')}
                </p>
                <div className="flex items-center gap-2 p-2 bg-muted rounded">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">
                    {t('guide.favorites.add.action')}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {t('guide.favorites.manage.title')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('guide.favorites.manage.desc')}
                </p>
                <div className="flex items-center gap-2 p-2 bg-muted rounded">
                  <Eye className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    {t('guide.favorites.manage.action')}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                {t('guide.favorites.warning')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 键盘快捷键 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5 text-purple-500" />
            {t('guide.shortcuts.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="font-semibold">
                {t('guide.shortcuts.basic.title')}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.basic.search')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.ctrlF')}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.basic.multiSelect')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.ctrlClick')}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.basic.clear')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.esc')}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">
                {t('guide.shortcuts.advanced.title')}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.advanced.theme')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.ctrlD')}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.advanced.copySelected')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.ctrlC')}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">
                    {t('guide.shortcuts.advanced.selectAllCategory')}
                  </span>
                  <Badge variant="outline">
                    {t('guide.shortcuts.combo.ctrlA')}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 兼容性与字体建议 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-teal-600" />
            {t('guide.tips.compat.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {tArray('guide.tips.compat.items').map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
