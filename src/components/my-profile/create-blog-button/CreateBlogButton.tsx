"use client"

import type React from "react"
import { useState, useCallback } from "react"
//components
import { Button } from "@/src/components/ui/button" 
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/src/components/ui/dialog"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { Label } from "@/src/components/ui/label" 
// icons
import { Upload, X, PenLine } from "lucide-react"  

export const CreateBlogButton = () => {
    const [newFeature, setNewFeature] = useState({
        title: "",
        description: "",
      })
      const [isModalOpen, setIsModalOpen] = useState(false)
      const [isDragOver, setIsDragOver] = useState(false)
      const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

      const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
      }, [])

      const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
      }, [])

      const removeFile = (index: number) => {
        setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
      }
      const handleSuggestFeature = () => {
        if (newFeature.title.trim() && newFeature.description.trim()) {
          console.log("New feature suggested:", newFeature, "Files:", uploadedFiles)
          setNewFeature({ title: "", description: "" })
          setUploadedFiles([])
          setIsModalOpen(false)
        }
      }

      const handleFileUpload = useCallback((files: FileList | null) => {
        if (!files) return
        const validFiles = Array.from(files).filter(
          (file) => file.type.startsWith("image/") || file.type.startsWith("video/"),
        )
        setUploadedFiles((prev) => [...prev, ...validFiles])
      }, [])

      const handleDrop = useCallback(
        (e: React.DragEvent) => {
          e.preventDefault()
          setIsDragOver(false)
          handleFileUpload(e.dataTransfer.files)
        },
        [handleFileUpload],
      )


    return (
    <div className="flex items-center gap-4">
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-sm text-white hover:bg-foreground hover:text-background bg-transparent px-4 border-2"
          ><PenLine />
            Crear nuevo blog
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg border-border bg-background text-foreground">
          <DialogHeader className="border-b border-border pb-4">
            <DialogTitle className="text-sm font-medium text-foreground">Nuevo Blog</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-xs font-medium text-muted-foreground">
                Titulo
              </Label>
              <Input
                id="title"
                placeholder="ejem., AI con N8N"
                value={newFeature.title}
                onChange={(e) => setNewFeature((prev) => ({ ...prev, title: e.target.value }))}
                className="text-sm h-9 border-border bg-background text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-xs font-medium text-muted-foreground">
                Descripcion breve
              </Label>
              <Textarea
                id="description"
                placeholder="Este blog es sobre ..."
                value={newFeature.description}
                onChange={(e) => setNewFeature((prev) => ({ ...prev, description: e.target.value }))}
                className="text-sm min-h-[70px] resize-none border-border bg-background text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-medium text-muted-foreground">Imagen de portada</Label>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-md p-6 text-center transition-colors ${
                  isDragOver ? "border-foreground bg-muted/50" : "border-border hover:border-muted-foreground"
                }`}
              >
                <Upload className="h-4 w-4 mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs text-muted-foreground mb-2">
                  Drop images or videos here, or{" "}
                  <label className="text-foreground cursor-pointer hover:underline">
                    browse files
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files)}
                    />
                  </label>
                </p>
                <p className="text-xs text-muted-foreground">Imagenes solamente</p>
              </div>
              {uploadedFiles.length > 0 && (
                <div className="space-y-2 mt-3">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-xs bg-muted/30 rounded px-3 py-2"
                    >
                      <span className="text-foreground truncate">{file.name}</span>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-muted-foreground hover:text-foreground ml-2"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="pt-3">
              <Button
                onClick={handleSuggestFeature}
                disabled={!newFeature.title.trim() || !newFeature.description.trim()}
                className="w-full h-9 text-xs bg-foreground text-background hover:bg-foreground/90"
              >
                Publicar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
      
    )
}