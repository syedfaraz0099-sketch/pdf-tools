import { PDFDocument } from "pdf-lib"

export async function POST(req:Request){

  const formData = await req.formData()

  const files = formData.getAll("files") as File[]

  const merged = await PDFDocument.create()

  for(const file of files){

    const bytes = await file.arrayBuffer()

    const pdf = await PDFDocument.load(bytes)

    const pages = await merged.copyPages(pdf,pdf.getPageIndices())

    pages.forEach(p=>merged.addPage(p))

  }

  const pdfBytes = await merged.save()

  return new Response(Buffer.from(pdfBytes),{
    headers:{
      "Content-Type":"application/pdf"
    }
  })

}