"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Camera, Bell, Monitor, Shield, Key, Save } from "lucide-react"

export default function SettingsPage() {
    const [profileData, setProfileData] = useState({
        name: "Alex Johnson",
        email: "alex.johnson@example.com",
        bio: "Passionate gamer and developer sharing knowledge through live streams.",
        website: "https://alexjohnson.dev",
    })

    const [streamingSettings, setStreamingSettings] = useState({
        bitrate: "6000",
        resolution: "1920x1080",
        framerate: "60",
        encoder: "x264",
    })

    const [notifications, setNotifications] = useState({
        streamStart: true,
        newFollower: true,
        donations: true,
        chatMentions: true,
        emailUpdates: false,
    })

    const handleProfileChange = (field: string, value: string) => {
        setProfileData((prev) => ({ ...prev, [field]: value }))
    }

    const handleStreamingChange = (field: string, value: string) => {
        setStreamingSettings((prev) => ({ ...prev, [field]: value }))
    }

    const handleNotificationChange = (field: string, value: boolean) => {
        setNotifications((prev) => ({ ...prev, [field]: value }))
    }

    return (

        <div className="max-w-4xl space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-balance">Settings</h1>
                <p className="text-muted-foreground">Manage your account and streaming preferences.</p>
            </div>

            {/* Profile Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile Settings
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src="/placeholder.svg?height=80&width=80" />
                            <AvatarFallback>AJ</AvatarFallback>
                        </Avatar>
                        <div>
                            <Button variant="outline" size="sm">
                                <Camera className="mr-2 h-4 w-4" />
                                Change Photo
                            </Button>
                            <p className="text-sm text-muted-foreground mt-1">JPG, PNG or GIF. Max size 2MB.</p>
                        </div>
                    </div>

                    <Separator />

                    {/* Profile Information */}
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Display Name</Label>
                            <Input
                                id="name"
                                value={profileData.name}
                                onChange={(e) => handleProfileChange("name", e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                id="email"
                                type="email"
                                value={profileData.email}
                                onChange={(e) => handleProfileChange("email", e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                            id="bio"
                            placeholder="Tell your audience about yourself..."
                            rows={3}
                            value={profileData.bio}
                            onChange={(e) => handleProfileChange("bio", e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input
                            id="website"
                            placeholder="https://yourwebsite.com"
                            value={profileData.website}
                            onChange={(e) => handleProfileChange("website", e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Streaming Preferences */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Monitor className="h-5 w-5" />
                        Streaming Preferences
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="bitrate">Bitrate (kbps)</Label>
                            <Select
                                value={streamingSettings.bitrate}
                                onValueChange={(value) => handleStreamingChange("bitrate", value)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2500">2500 kbps</SelectItem>
                                    <SelectItem value="4000">4000 kbps</SelectItem>
                                    <SelectItem value="6000">6000 kbps</SelectItem>
                                    <SelectItem value="8000">8000 kbps</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="resolution">Resolution</Label>
                            <Select
                                value={streamingSettings.resolution}
                                onValueChange={(value) => handleStreamingChange("resolution", value)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1280x720">720p (1280x720)</SelectItem>
                                    <SelectItem value="1920x1080">1080p (1920x1080)</SelectItem>
                                    <SelectItem value="2560x1440">1440p (2560x1440)</SelectItem>
                                    <SelectItem value="3840x2160">4K (3840x2160)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="framerate">Frame Rate</Label>
                            <Select
                                value={streamingSettings.framerate}
                                onValueChange={(value) => handleStreamingChange("framerate", value)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="30">30 FPS</SelectItem>
                                    <SelectItem value="60">60 FPS</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="encoder">Encoder</Label>
                            <Select
                                value={streamingSettings.encoder}
                                onValueChange={(value) => handleStreamingChange("encoder", value)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="x264">x264 (Software)</SelectItem>
                                    <SelectItem value="nvenc">NVENC (Hardware)</SelectItem>
                                    <SelectItem value="amd">AMD VCE (Hardware)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notifications
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="stream-start">Stream Start Notifications</Label>
                            <p className="text-sm text-muted-foreground">Get notified when your stream goes live</p>
                        </div>
                        <Switch
                            id="stream-start"
                            checked={notifications.streamStart}
                            onCheckedChange={(checked: boolean) => handleNotificationChange("streamStart", checked)}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="new-follower">New Follower Notifications</Label>
                            <p className="text-sm text-muted-foreground">Get notified when someone follows you</p>
                        </div>
                        <Switch
                            id="new-follower"
                            checked={notifications.newFollower}
                            onCheckedChange={(checked: boolean) => handleNotificationChange("newFollower", checked)}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="donations">Donation Notifications</Label>
                            <p className="text-sm text-muted-foreground">Get notified when you receive donations</p>
                        </div>
                        <Switch
                            id="donations"
                            checked={notifications.donations}
                            onCheckedChange={(checked: boolean) => handleNotificationChange("donations", checked)}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="chat-mentions">Chat Mentions</Label>
                            <p className="text-sm text-muted-foreground">Get notified when mentioned in chat</p>
                        </div>
                        <Switch
                            id="chat-mentions"
                            checked={notifications.chatMentions}
                            onCheckedChange={(checked: boolean) => handleNotificationChange("chatMentions", checked)}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="email-updates">Email Updates</Label>
                            <p className="text-sm text-muted-foreground">Receive weekly analytics and updates via email</p>
                        </div>
                        <Switch
                            id="email-updates"
                            checked={notifications.emailUpdates}
                            onCheckedChange={(checked: boolean) => handleNotificationChange("emailUpdates", checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Security
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label>Change Password</Label>
                            <p className="text-sm text-muted-foreground">Update your account password</p>
                        </div>
                        <Button variant="outline">
                            <Key className="mr-2 h-4 w-4" />
                            Change Password
                        </Button>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label>Two-Factor Authentication</Label>
                            <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                        </div>
                        <Button variant="outline">Enable 2FA</Button>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                        <div>
                            <Label>Stream Key</Label>
                            <p className="text-sm text-muted-foreground">Your unique streaming key for OBS/streaming software</p>
                        </div>
                        <Button variant="outline">Regenerate Key</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                </Button>
            </div>
        </div>
    )
}
