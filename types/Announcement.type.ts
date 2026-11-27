export interface AnnouncementType {
    AnnouncementID: string | null;
    Content: string | null;
    FileCount: number | null;
    Files: FileType[] | null;
    Level: number | null;
    PublicDate: string | null;
    Readed: number | null;
    Title: string | null;
    Total: number | null;
    Type: string | null;
    isDraft: boolean | null;
    Code: string | null;
    Creator: string | null;
    Email: string | null
    EmailSent: string | null


    // AnnouncementID: string
    // Title: string
    // Content: string
    // Type: string
    // PublicDate: string
    // Code: string
    // Creator: string
    // Files: string
    // FileCount: number
    // isDraft: boolean
    // Email: string
    // EmailSent: string
    // Level: number
    // Total: number
  }

  export interface FileType {
    Originalname: string | null;
    Filename: string | null;
    Size: number | null;
    Type: string | null;
  }