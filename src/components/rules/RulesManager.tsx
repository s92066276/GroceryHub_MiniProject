'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Upload, RotateCcw, Sliders, ChevronDown, ChevronUp } from 'lucide-react';
import { HealthierAlternativesTab } from './HealthierAlternativesTab';
import { CategoryAssociationsTab } from './CategoryAssociationsTab';
import { ExpiryRulesTab } from './ExpiryRulesTab';
import { CustomRulesTab } from './CustomRulesTab';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import {
  exportRules,
  importRules,
  resetToDefaults,
} from '@/lib/rules-storage';

export default function RulesManager() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    healthier: true,
    category: false,
    expiry: false,
    custom: false,
  });
  const { toast } = useToast();

  const handleExport = () => {
    try {
      const rulesJson = exportRules();
      const blob = new Blob([rulesJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `grocery-rules-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: 'Rules exported',
        description: 'Your rules have been exported successfully.',
      });
    } catch (error) {
      toast({
        title: 'Export failed',
        description: 'Failed to export rules.',
        variant: 'destructive',
      });
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const content = event.target?.result as string;
            importRules(content);
            setRefreshKey(prev => prev + 1);
            toast({
              title: 'Rules imported',
              description: 'Your rules have been imported successfully.',
            });
          } catch (error) {
            toast({
              title: 'Import failed',
              description: error instanceof Error ? error.message : 'Invalid file format.',
              variant: 'destructive',
            });
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    try {
      resetToDefaults();
      setRefreshKey(prev => prev + 1);
      toast({
        title: 'Rules reset',
        description: 'All rules have been reset to defaults.',
      });
    } catch (error) {
      toast({
        title: 'Reset failed',
        description: 'Failed to reset rules.',
        variant: 'destructive',
      });
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border/60">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <Sliders className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold gradient-text">App Settings</h1>
          </div>
          <p className="text-sm text-muted-foreground ml-12">
            Personalize your shopping experience by configuring suggestion rules and preferences
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleExport}
            className="rounded-lg border-border hover:bg-accent/50 font-medium"
          >
            <Download className="mr-2 h-4 w-4" />
            Backup Settings
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleImport}
            className="rounded-lg border-border hover:bg-accent/50 font-medium"
          >
            <Upload className="mr-2 h-4 w-4" />
            Restore Settings
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm"
                className="rounded-lg border-destructive/50 hover:bg-destructive/10 hover:border-destructive text-destructive font-medium"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Restore Defaults
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-2xl">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-lg font-semibold">Restore Default Settings?</AlertDialogTitle>
                <AlertDialogDescription className="text-sm">
                  All your personalized rules will be replaced with the default settings. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel className="rounded-lg h-10 px-4">Keep My Settings</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleReset}
                  className="rounded-lg bg-destructive hover:bg-destructive/90 text-destructive-foreground h-10 px-4"
                >
                  Restore Defaults
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Collapsible Sections */}
      <div className="space-y-4">
        {/* Healthier Alternatives Section */}
        <Card className="border-2 border-border/60 hover:border-primary/30 transition-all duration-300">
          <CardHeader 
            className="cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => toggleSection('healthier')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-50 rounded-xl">
                  <span className="text-2xl">🥗</span>
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold">Nutritional Substitutions</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    Configure healthier alternatives for items in your shopping list
                  </CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {expandedSections.healthier ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </Button>
            </div>
          </CardHeader>
          {expandedSections.healthier && (
            <CardContent className="pt-0">
              <HealthierAlternativesTab key={refreshKey} onRefresh={() => setRefreshKey(prev => prev + 1)} />
            </CardContent>
          )}
        </Card>

        {/* Category Associations Section */}
        <Card className="border-2 border-border/60 hover:border-primary/30 transition-all duration-300">
          <CardHeader 
            className="cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => toggleSection('category')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <span className="text-2xl">🔗</span>
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold">Related Items</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    Set up item relationships to get smart suggestions when shopping
                  </CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {expandedSections.category ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </Button>
            </div>
          </CardHeader>
          {expandedSections.category && (
            <CardContent className="pt-0">
              <CategoryAssociationsTab key={refreshKey} onRefresh={() => setRefreshKey(prev => prev + 1)} />
            </CardContent>
          )}
        </Card>

        {/* Expiry Rules Section */}
        <Card className="border-2 border-border/60 hover:border-primary/30 transition-all duration-300">
          <CardHeader 
            className="cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => toggleSection('expiry')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-50 rounded-xl">
                  <span className="text-2xl">⏰</span>
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold">Shelf Life Settings</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    Define how long different products typically last before expiring
                  </CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {expandedSections.expiry ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </Button>
            </div>
          </CardHeader>
          {expandedSections.expiry && (
            <CardContent className="pt-0">
              <ExpiryRulesTab key={refreshKey} onRefresh={() => setRefreshKey(prev => prev + 1)} />
            </CardContent>
          )}
        </Card>

        {/* Custom Rules Section */}
        <Card className="border-2 border-border/60 hover:border-primary/30 transition-all duration-300">
          <CardHeader 
            className="cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => toggleSection('custom')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-50 rounded-xl">
                  <span className="text-2xl">⚙️</span>
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold">Advanced Rules</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    Create custom logic with JSON-based conditions for power users
                  </CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {expandedSections.custom ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </Button>
            </div>
          </CardHeader>
          {expandedSections.custom && (
            <CardContent className="pt-0">
              <CustomRulesTab key={refreshKey} onRefresh={() => setRefreshKey(prev => prev + 1)} />
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}

