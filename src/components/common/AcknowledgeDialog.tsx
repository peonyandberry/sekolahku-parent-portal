import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { student, type SchoolProgram } from "@/data/demo";
import { acknowledgeProgram } from "@/lib/acknowledgements";
import { fmtDate } from "@/lib/school";

export function AcknowledgeDialog({ program }: { program: SchoolProgram }) {
  const [open, setOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const confirm = () => {
    acknowledgeProgram(program.id);
    setOpen(false);
    setAgreed(false);
    toast.success("Pengakuan diterima", { description: `${program.title} — terima kasih.` });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full rounded-full sm:w-auto">
          <CheckCircle2 /> Saya Maklum
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Pengakuan Ibu Bapa</DialogTitle>
          <DialogDescription>
            {program.title} · {fmtDate(program.date, "EEEE, d MMMM yyyy")}
          </DialogDescription>
        </DialogHeader>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-muted/50 p-4 text-sm leading-relaxed text-foreground">
          <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
          <span>
            Saya telah membaca maklumat program ini dan akan memastikan <b>{student.shortName}</b> memakai
            pakaian yang ditetapkan serta membawa barang yang diperlukan.
          </span>
        </label>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Batal
          </Button>
          <Button disabled={!agreed} onClick={confirm}>
            Sahkan Pengakuan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
