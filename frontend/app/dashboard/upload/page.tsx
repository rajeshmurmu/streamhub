"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, Calendar, Save, Send } from "lucide-react"
import axios from "axios"

export default function UploadPage() {
    const [dragActive, setDragActive] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        tags: "",
        scheduleDate: "",
        scheduleTime: "",
    })

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0])
        }
    }

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }


    const handleScheduleVideo = async () => {
        // Handle video scheduling logic here
        try {
            const response = await axios.post(`http://localhost:5000/api/videos/upload`, {
                ...formData,
                video: selectedFile
            }, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

            console.log("data", response.data)

        } catch (error) {
            console.log("Error Schedule the video", error)

        }
    }

    return (
        <div className="max-w-4/5 mx-auto">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-balance">Upload Video</h1>
                <p className="text-muted-foreground">Upload and schedule your video content for streaming.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Upload Section */}
                <div className="lg:col-span-2 space-y-6">
                    {/* File Upload */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Upload className="h-5 w-5" />
                                Video File
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                                    }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    accept="video/*"
                                    onChange={handleFileSelect}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />

                                {selectedFile ? (
                                    <div className="space-y-2">
                                        <div className="w-16 h-16 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
                                            <Upload className="h-8 w-8 text-primary" />
                                        </div>
                                        <p className="font-medium">{selectedFile.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="w-16 h-16 mx-auto bg-muted rounded-lg flex items-center justify-center">
                                            <Upload className="h-8 w-8 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-medium">Drop your video here</p>
                                            <p className="text-muted-foreground">or click to browse files</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">Supports MP4, MOV, AVI up to 2GB</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Video Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Video Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    placeholder="Enter video title..."
                                    value={formData.title}
                                    onChange={(e) => handleInputChange("title", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Describe your video content..."
                                    rows={4}
                                    value={formData.description}
                                    onChange={(e) => handleInputChange("description", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tags">Tags</Label>
                                <Input
                                    id="tags"
                                    placeholder="gaming, tutorial, react, javascript..."
                                    value={formData.tags}
                                    onChange={(e) => handleInputChange("tags", e.target.value)}
                                />
                                <p className="text-sm text-muted-foreground">Separate tags with commas</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Thumbnail Upload */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ImageIcon className="h-5 w-5" />
                                Thumbnail
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                                <div className="w-12 h-12 mx-auto bg-muted rounded-lg flex items-center justify-center mb-2">
                                    <ImageIcon className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <p className="text-sm font-medium">Upload Thumbnail</p>
                                <p className="text-xs text-muted-foreground">1280x720 recommended</p>
                                <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                                    Choose File
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Schedule */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Schedule
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">Go Live Date</Label>
                                <Input
                                    id="date"
                                    type="date"
                                    value={formData.scheduleDate}
                                    onChange={(e) => handleInputChange("scheduleDate", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="time">Go Live Time</Label>
                                <Input
                                    id="time"
                                    type="time"
                                    value={formData.scheduleTime}
                                    onChange={(e) => handleInputChange("scheduleTime", e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <Button onClick={handleScheduleVideo} className="w-full" size="lg">
                            <Send className="mr-2 h-4 w-4" />
                            Schedule Live
                        </Button>
                        <Button variant="outline" className="w-full bg-transparent" size="lg">
                            <Save className="mr-2 h-4 w-4" />
                            Save Draft
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
