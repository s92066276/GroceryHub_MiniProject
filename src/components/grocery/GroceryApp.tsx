'use client';

import { useState } from 'react';
import { useGroceryData } from '@/hooks/use-grocery-data';
import AppHeader from './AppHeader';
import { AddItemFormDialog } from './AddItemFormDialog';
import { GroceryListTable } from './GroceryListTable';
import { ActionPanel } from './ActionPanel';
import { ChatInterface } from './ChatInterface';
import { Button } from '@/components/ui/button';
import { MessageSquare, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function GroceryApp() {
  const { groceryList, purchaseHistory, isLoaded, addItem, removeItem, editItem } = useGroceryData();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* ActionPanel - New Card-Based Design */}
        <div className="mb-8">
          <ActionPanel
            groceryList={groceryList.map(item => item.name)}
            purchaseHistory={purchaseHistory}
            isLoaded={isLoaded}
          />
        </div>

        {/* Main content area with sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Grocery List - takes most of the space */}
          <div className="lg:col-span-8 xl:col-span-9">
            <GroceryListTable
              groceryList={groceryList}
              onRemoveItem={removeItem}
              onEditItem={editItem}
              isLoaded={isLoaded}
            />
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <Sheet open={isChatOpen} onOpenChange={setIsChatOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full h-auto py-6 flex flex-col items-center gap-2 rounded-xl border-border hover:bg-accent/50 font-medium smooth-transition"
                >
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <span className="text-sm">AI Assistant</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[540px] p-0 flex flex-col">
                <SheetHeader className="px-6 py-4 border-b border-border">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="text-xl font-semibold">AI Assistant</SheetTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsChatOpen(false)}
                      className="h-8 w-8 rounded-lg"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </SheetHeader>
                <div className="flex-1 overflow-hidden">
                  <ChatInterface
                    groceryList={groceryList}
                    purchaseHistory={purchaseHistory}
                    onAddItem={addItem}
                    onRemoveItem={removeItem}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Floating Action Button for Add Item */}
        <AddItemFormDialog
          onAddItem={addItem}
          disabled={!isLoaded}
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
        />
      </main>
    </div>
  );
}
