'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';

const formSchema = z.object({
  itemName: z.string().min(2, {
    message: 'Item name must be at least 2 characters.',
  }),
  quantity: z.coerce.number().positive().optional().or(z.literal('')),
  unit: z.string().optional(),
  category: z.string().optional(),
  expiryDate: z.string().optional(),
});

interface AddItemFormDialogProps {
  onAddItem: (itemName: string, quantity?: number, unit?: string, category?: string, expiryDate?: string) => void;
  disabled?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddItemFormDialog({ onAddItem, disabled, open, onOpenChange }: AddItemFormDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      itemName: '',
      quantity: '',
      unit: '',
      category: '',
      expiryDate: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddItem(
      values.itemName,
      values.quantity ? Number(values.quantity) : undefined,
      values.unit || undefined,
      values.category || undefined,
      values.expiryDate || undefined
    );
    form.reset();
    onOpenChange(false);
  }

  return (
    <>
      {/* Floating Action Button */}
      <Button
        onClick={() => onOpenChange(true)}
        disabled={disabled}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/50 hover:shadow-primary/70 smooth-transition z-40 flex items-center justify-center"
        size="lg"
      >
        <Plus className="h-6 w-6" />
        <span className="sr-only">Add new item</span>
      </Button>

      {/* Dialog */}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[650px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">Create New Entry</DialogTitle>
            <DialogDescription>
              Fill in the details below to add an item to your shopping list
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-5">
              {/* First Row: Category and Expiry Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Product Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || undefined} disabled={disabled}>
                        <FormControl>
                          <SelectTrigger className="h-11 rounded-lg border-border bg-background">
                            <SelectValue placeholder="Choose a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Dairy">Dairy</SelectItem>
                          <SelectItem value="Fruits">Fruits</SelectItem>
                          <SelectItem value="Vegetables">Vegetables</SelectItem>
                          <SelectItem value="Meat">Meat</SelectItem>
                          <SelectItem value="Beverages">Beverages</SelectItem>
                          <SelectItem value="Bakery">Bakery</SelectItem>
                          <SelectItem value="Pantry">Pantry</SelectItem>
                          <SelectItem value="Snacks">Snacks</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="expiryDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Best Before Date</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          disabled={disabled}
                          className="h-11 rounded-lg border-border bg-background"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Second Row: Item Name (Full Width) */}
              <FormField
                control={form.control}
                name="itemName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Product Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="What do you need to buy? (e.g., Fresh Tomatoes, Whole Wheat Bread)" 
                        {...field} 
                        disabled={disabled}
                        className="h-11 rounded-lg border-border bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Third Row: Amount and Measurement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">How Much?</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="Enter amount (e.g., 5)" 
                          {...field} 
                          disabled={disabled}
                          className="h-11 rounded-lg border-border bg-background"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Measurement Unit</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || undefined} disabled={disabled}>
                        <FormControl>
                          <SelectTrigger className="h-11 rounded-lg border-border bg-background">
                            <SelectValue placeholder="Pick a unit" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="g">g</SelectItem>
                          <SelectItem value="L">L</SelectItem>
                          <SelectItem value="mL">mL</SelectItem>
                          <SelectItem value="pieces">pieces</SelectItem>
                          <SelectItem value="pack">pack</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 h-11 rounded-lg font-medium"
                >
                  Discard
                </Button>
                <Button 
                  type="submit" 
                  disabled={disabled}
                  className="flex-1 h-11 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium smooth-transition"
                >
                  <Plus className="mr-2 h-4 w-4" /> Save to List
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}

