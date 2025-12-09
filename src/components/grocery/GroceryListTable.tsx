'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash2, Edit, ShoppingBag, CheckCircle2, Circle } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { EditItemDialog } from './EditItemDialog';
import type { GroceryItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface GroceryListTableProps {
  groceryList: GroceryItem[];
  onRemoveItem: (itemId: string) => void;
  onEditItem: (item: GroceryItem) => void;
  isLoaded: boolean;
}

export function GroceryListTable({ groceryList, onRemoveItem, onEditItem, isLoaded }: GroceryListTableProps) {
  const [editingItem, setEditingItem] = useState<GroceryItem | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const handleEditClick = (item: GroceryItem) => {
    setEditingItem(item);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = (item: GroceryItem) => {
    onEditItem(item);
    setIsEditDialogOpen(false);
    setEditingItem(null);
  };

  const toggleChecked = (itemId: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };
    
  if (!isLoaded) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-20" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Shopping List</h2>
              <p className="text-sm text-muted-foreground">
                {groceryList.length === 0 
                  ? 'No items yet' 
                  : `${groceryList.length} ${groceryList.length === 1 ? 'item' : 'items'} to shop`}
              </p>
            </div>
          </div>
          {groceryList.length > 0 && (
            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20 text-sm px-3 py-1.5">
              {checkedItems.size} / {groceryList.length} checked
            </Badge>
          )}
        </div>

        {/* Items Grid */}
        {groceryList.length === 0 ? (
          <div className="text-center py-20 space-y-4 bg-card/50 rounded-2xl border-2 border-dashed border-border">
            <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-primary" />
            </div>
            <div>
              <p className="text-foreground font-semibold text-lg">Your shopping list is empty</p>
              <p className="text-sm text-muted-foreground mt-2">Click the + button to add your first item</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {groceryList.map((item) => {
              const isChecked = checkedItems.has(item.id);
              return (
                <div
                  key={item.id}
                  className={`group relative p-5 rounded-xl border-2 transition-all duration-300 ${
                    isChecked
                      ? 'bg-muted/50 border-primary/30 opacity-75'
                      : 'bg-card border-border hover:border-primary/40 hover:shadow-lg hover:scale-[1.02]'
                  }`}
                >
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleChecked(item.id)}
                    className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted transition-colors"
                    aria-label={isChecked ? 'Uncheck item' : 'Check item'}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>

                  {/* Item Content */}
                  <div className="pr-10">
                    <h3 className={`font-semibold text-lg mb-2 ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {item.name}
                    </h3>
                    
                    {item.category && (
                      <Badge variant="outline" className="mb-3 text-xs">
                        {item.category}
                      </Badge>
                    )}
                    
                    <div className="space-y-2">
                      {(item.quantity || item.unit) && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Quantity:</span>
                          <span className="font-medium text-foreground">
                            {item.quantity && item.unit 
                              ? `${item.quantity} ${item.unit}`
                              : item.quantity 
                              ? item.quantity.toString()
                              : item.unit || 'Not specified'}
                          </span>
                        </div>
                      )}
                      
                      {item.expiryDate && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Expires:</span>
                          <span className="font-medium text-foreground">
                            {new Date(item.expiryDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEditClick(item)}
                      className="flex-1 h-9 rounded-lg hover:bg-primary/10 hover:text-primary smooth-transition"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onRemoveItem(item.id)}
                      className="flex-1 h-9 rounded-lg hover:bg-destructive/10 hover:text-destructive smooth-transition"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      <EditItemDialog
        item={editingItem}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveEdit}
      />
    </>
  );
}
