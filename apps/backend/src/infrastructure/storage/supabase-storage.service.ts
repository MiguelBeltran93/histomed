import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

export interface UploadResult {
  fileKey: string
  fileUrl: string
}

@Injectable()
export class SupabaseStorageService {
  private readonly client: SupabaseClient
  private readonly bucket: string

  constructor(private readonly configService: ConfigService) {
    this.client = createClient(
      this.configService.getOrThrow('supabase.url'),
      this.configService.getOrThrow('supabase.serviceKey')
    )
    this.bucket = this.configService.get('supabase.storageBucket', 'histomed-documents')
  }

  async upload(fileBuffer: Buffer, fileKey: string, mimeType: string): Promise<UploadResult> {
    const { error } = await this.client.storage
      .from(this.bucket)
      .upload(fileKey, fileBuffer, { contentType: mimeType, upsert: false })

    if (error) throw new Error(`Storage upload failed: ${error.message}`)

    const { data } = this.client.storage.from(this.bucket).getPublicUrl(fileKey)
    return { fileKey, fileUrl: data.publicUrl }
  }

  async delete(fileKey: string): Promise<void> {
    const { error } = await this.client.storage.from(this.bucket).remove([fileKey])
    if (error) throw new Error(`Storage delete failed: ${error.message}`)
  }

  async getSignedUrl(fileKey: string, expiresInSeconds = 3600): Promise<string> {
    const { data, error } = await this.client.storage
      .from(this.bucket)
      .createSignedUrl(fileKey, expiresInSeconds)

    if (error) throw new Error(`Failed to create signed URL: ${error.message}`)
    return data.signedUrl
  }
}
