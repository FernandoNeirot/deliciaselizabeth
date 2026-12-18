"use client";

import { useEffect, useState } from "react";
import { Check, Copy, EyeOff, Link2, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { useCustomProducts } from "@/hooks/useProducts";
import {
  createDeliveryLink,
  deleteDeliveryLink,
  deleteReview,
  generateReviewUrl,
  setReviewApproved,
  subscribeToDeliveryLinks,
  subscribeToReviews,
} from "@/services/reviewService";
import type { DeliveryLink, Review } from "@/types/review";

const Stars = ({ value }: { value: number }) => (
  <span className="inline-flex" aria-label={`${value} de 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={`w-4 h-4 ${n <= value ? "fill-primary text-primary" : "text-border"}`} />
    ))}
  </span>
);

const ReviewsPanel = () => {
  const { products } = useCustomProducts();
  const [links, setLinks] = useState<DeliveryLink[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [clientName, setClientName] = useState("");
  const [productId, setProductId] = useState("");
  const [creating, setCreating] = useState(false);
  const [lastUrl, setLastUrl] = useState("");

  useEffect(() => {
    const onError = (e: Error) =>
      toast({ title: "No se pudieron cargar las valoraciones", description: e.message, variant: "destructive" });
    const offLinks = subscribeToDeliveryLinks(setLinks, onError);
    const offReviews = subscribeToReviews(setReviews, onError);
    return () => {
      offLinks();
      offReviews();
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const product = products.find((p) => p.id === productId);
    if (!product || !clientName.trim()) return;
    setCreating(true);
    try {
      const link = await createDeliveryLink(product.id, product.name, clientName.trim());
      setLastUrl(generateReviewUrl(link.id));
      setClientName("");
    } catch (error) {
      toast({
        title: "No se pudo crear el enlace",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive",
      });
    } finally {
      setCreating(false);
    }
  };

  const copy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    toast({ title: "Enlace copiado" });
  };

  const run = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      toast({
        title: "No se pudo completar la acción",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive",
      });
    }
  };

  const pending = reviews.filter((r) => !r.approved).length;
  const pendingLinks = links.filter((l) => !l.used);

  return (
    <section className="mt-12" aria-labelledby="valoraciones-titulo">
      <h2 id="valoraciones-titulo" className="text-2xl font-serif font-semibold mb-1">
        Valoraciones de clientas
      </h2>
      <p className="text-muted-foreground text-sm mb-6">
        Generá un enlace por entrega y envíaselo a la clienta. Las valoraciones se publican en el sitio
        solo cuando las aprobás.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <form onSubmit={handleCreate} className="bg-card rounded-2xl p-6 shadow-soft border border-border space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Link2 className="w-4 h-4" /> Nuevo enlace de valoración
            </h3>
            <div className="space-y-2">
              <Label htmlFor="rv-client">Nombre de la clienta</Label>
              <Input id="rv-client" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Ej: María" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rv-product">Producto entregado</Label>
              <select
                id="rv-product"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">Elegí un producto…</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <Button type="submit" variant="hero" disabled={creating || !productId || !clientName.trim()}>
              {creating ? "Generando..." : "Generar enlace"}
            </Button>

            {lastUrl && (
              <div className="rounded-xl bg-secondary/50 p-3 space-y-2">
                <p className="text-xs break-all text-muted-foreground">{lastUrl}</p>
                <div className="flex gap-2 flex-wrap">
                  <Button type="button" size="sm" variant="outline" onClick={() => void copy(lastUrl)}>
                    <Copy className="w-4 h-4" /> Copiar
                  </Button>
                  <Button type="button" size="sm" variant="whatsapp" asChild>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`¡Hola! Gracias por tu pedido 💚 Contanos cómo fue tu experiencia: ${lastUrl}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enviar por WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </form>

          <div className="bg-card rounded-2xl p-6 shadow-soft border border-border">
            <h3 className="font-semibold mb-3">Enlaces sin usar ({pendingLinks.length})</h3>
            {pendingLinks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay enlaces pendientes.</p>
            ) : (
              <ul className="space-y-2">
                {pendingLinks.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-2 text-sm">
                    <span className="min-w-0 truncate">
                      <strong>{l.clientName}</strong> · {l.productName}
                    </span>
                    <span className="flex gap-1 shrink-0">
                      <Button size="sm" variant="ghost" aria-label="Copiar enlace" onClick={() => void copy(generateReviewUrl(l.id))}>
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" aria-label="Eliminar enlace" onClick={() => void run(() => deleteDeliveryLink(l.id))}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-soft border border-border h-fit">
          <h3 className="font-semibold mb-3">
            Valoraciones recibidas ({reviews.length}){pending > 0 && ` · ${pending} por aprobar`}
          </h3>
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no recibiste valoraciones.</p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((r) => (
                <li key={r.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <Stars value={r.rating} />
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.approved ? "bg-primary/10 text-primary" : "bg-accent/20 text-foreground"}`}>
                      {r.approved ? "Publicada" : "Pendiente"}
                    </span>
                  </div>
                  <p className="text-sm font-medium mt-1">
                    {r.clientName} <span className="text-muted-foreground font-normal">· {r.productName}</span>
                  </p>
                  {r.comment && <p className="text-sm text-muted-foreground mt-1">“{r.comment}”</p>}
                  <div className="flex gap-2 mt-2">
                    {r.approved ? (
                      <Button size="sm" variant="outline" onClick={() => void run(() => setReviewApproved(r.id, false))}>
                        <EyeOff className="w-4 h-4" /> Ocultar
                      </Button>
                    ) : (
                      <Button size="sm" variant="hero" onClick={() => void run(() => setReviewApproved(r.id, true))}>
                        <Check className="w-4 h-4" /> Aprobar
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" aria-label="Eliminar valoración" onClick={() => void run(() => deleteReview(r.id))}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsPanel;
