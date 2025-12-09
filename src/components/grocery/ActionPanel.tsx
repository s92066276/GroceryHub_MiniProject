'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { PurchaseHistoryItem } from '@/lib/types';
import { getRepurchaseSuggestions, getHealthierAlternatives, getExpiryReminders } from '@/lib/actions';
import { Recycle, Wheat, AlertTriangle, Loader2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface ActionPanelProps {
  groceryList: string[];
  purchaseHistory: PurchaseHistoryItem[];
  isLoaded: boolean;
}

type ActionType = 're-purchase' | 'healthier' | 'expiry' | null;

interface ActionState {
  type: ActionType;
  suggestions: string[];
  isLoading: boolean;
  isExpanded: boolean;
}

export function ActionPanel({ groceryList, purchaseHistory, isLoaded }: ActionPanelProps) {
  const [actions, setActions] = useState<Record<ActionType, ActionState>>({
    're-purchase': { type: 're-purchase', suggestions: [], isLoading: false, isExpanded: false },
    'healthier': { type: 'healthier', suggestions: [], isLoading: false, isExpanded: false },
    'expiry': { type: 'expiry', suggestions: [], isLoading: false, isExpanded: false },
  });

  const handleAction = async (actionType: ActionType) => {
    if (!actionType || actions[actionType].isLoading) return;
    
    setActions(prev => ({
      ...prev,
      [actionType]: { ...prev[actionType], isLoading: true, isExpanded: true, suggestions: [] }
    }));
    
    let results: string[] = [];
    
    try {
      if (actionType === 're-purchase') {
        results = await getRepurchaseSuggestions(purchaseHistory, groceryList);
      } else if (actionType === 'healthier') {
        results = await getHealthierAlternatives(groceryList);
      } else if (actionType === 'expiry') {
        results = await getExpiryReminders(purchaseHistory);
      }
      
      setActions(prev => ({
        ...prev,
        [actionType]: { ...prev[actionType], suggestions: results, isLoading: false }
      }));
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setActions(prev => ({
        ...prev,
        [actionType]: { 
          ...prev[actionType], 
          suggestions: ['An error occurred while fetching suggestions. Please try again.'], 
          isLoading: false 
        }
      }));
    }
  };

  const toggleExpand = (actionType: ActionType) => {
    setActions(prev => ({
      ...prev,
      [actionType]: { ...prev[actionType], isExpanded: !prev[actionType].isExpanded }
    }));
  };

  const actionConfig = {
    're-purchase': {
      icon: Recycle,
      title: 'Re-Purchase Suggestions',
      description: 'Items you might need to buy again',
      color: 'bg-primary/10 text-primary border-primary/20',
      iconBg: 'bg-primary/20',
      buttonColor: 'bg-primary hover:bg-primary/90 text-white',
    },
    'healthier': {
      icon: Wheat,
      title: 'Healthier Alternatives',
      description: 'Better options for your items',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-100',
      buttonColor: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
    'expiry': {
      icon: AlertTriangle,
      title: 'Expiry Reminders',
      description: 'Items expiring soon',
      color: 'bg-red-50 text-red-700 border-red-200',
      iconBg: 'bg-red-100',
      buttonColor: 'bg-red-600 hover:bg-red-700 text-white',
    },
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">AI Assistant Features</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(['re-purchase', 'healthier', 'expiry'] as ActionType[]).map((actionType) => {
          if (!actionType) return null;
          const config = actionConfig[actionType];
          const Icon = config.icon;
          const action = actions[actionType];
          const hasResults = action.suggestions.length > 0;

          return (
            <div
              key={actionType}
              className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                action.isExpanded 
                  ? `${config.color} shadow-lg scale-[1.02]` 
                  : 'bg-card border-border hover:border-primary/30 hover:shadow-md'
              }`}
            >
              {/* Header Section */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${config.iconBg} ${action.isExpanded ? 'scale-110' : ''} transition-transform duration-300`}>
                    <Icon className={`h-6 w-6 ${action.isExpanded ? config.color.split(' ')[1] : 'text-primary'}`} />
                  </div>
                  {hasResults && (
                    <Badge 
                      variant="secondary" 
                      className={`${action.isExpanded ? 'bg-white/80' : 'bg-primary/10'} text-xs`}
                    >
                      {action.suggestions.length}
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-base text-foreground">{config.title}</h3>
                  <p className="text-xs text-muted-foreground">{config.description}</p>
                </div>

                {/* Action Button */}
                <Button
                  onClick={() => handleAction(actionType)}
                  disabled={!isLoaded || action.isLoading}
                  className={`w-full mt-4 ${config.buttonColor} font-medium smooth-transition`}
                  size="sm"
                >
                  {action.isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : hasResults ? (
                    'Refresh'
                  ) : (
                    'Get Suggestions'
                  )}
                </Button>
              </div>

              {/* Results Section - Expandable */}
              {hasResults && (
                <div className="border-t border-border/50">
                  <button
                    onClick={() => toggleExpand(actionType)}
                    className="w-full px-5 py-3 flex items-center justify-between hover:bg-muted/30 transition-colors"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {action.isExpanded ? 'Hide' : 'Show'} Results
                    </span>
                    {action.isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>

                  {action.isExpanded && (
                    <div className="px-5 pb-5 space-y-2 max-h-96 overflow-y-auto">
                      {action.suggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg bg-background/80 border border-border/50 hover:bg-muted/30 smooth-transition"
                        >
                          <p className="text-sm text-foreground leading-relaxed">{suggestion}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
