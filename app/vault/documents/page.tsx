'use client';

import { PageHeader } from '@/components/page-header';
import { FileText, Folder, Upload, File, Download, MoreVertical } from 'lucide-react';
import Link from 'next/link';

const folders = [
  { icon: 'badge', title: 'Passports & IDs', count: 4, color: 'text-blue-500' },
  { icon: 'home', title: 'Property Deeds', count: 2, color: 'text-emerald-500' },
  { icon: 'heart', title: 'Health Records', count: 12, color: 'text-rose-500' },
  { icon: 'landmark', title: 'Financial', count: 8, color: 'text-violet-500' },
];

const recentFiles = [
  { name: 'John_Passport_2023.pdf', type: 'PDF', size: '2.4 MB', date: '2 days ago' },
  { name: 'Property_Deed_2023.pdf', type: 'PDF', size: '1.8 MB', date: '1 week ago' },
  { name: 'Insurance_Policy.pdf', type: 'PDF', size: '3.2 MB', date: '2 weeks ago' },
];

export default function DocumentsPage() {
  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <PageHeader
        icon={<FileText className="w-8 h-8" />}
        title="Documents"
        subtitle="Securely manage your family's sensitive documents and records."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
            <Upload className="w-4 h-4" />
            Upload or Scan
          </button>
        }
      />

      {/* Folders Grid */}
      <div className="mb-8">
        <h3 className="font-semibold text-foreground mb-4">My Vault</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {folders.map((folder, idx) => (
            <div
              key={idx}
              className="p-4 bg-card border border-border rounded-lg hover:bg-muted transition-colors cursor-pointer group"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Folder className={`w-6 h-6 ${folder.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{folder.title}</p>
                  <p className="text-xs text-muted-foreground">{folder.count} files</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Files */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Recent Documents</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-semibold text-muted-foreground py-3 px-4">Name</th>
                <th className="text-left text-xs font-semibold text-muted-foreground py-3 px-4">Type</th>
                <th className="text-left text-xs font-semibold text-muted-foreground py-3 px-4">Size</th>
                <th className="text-left text-xs font-semibold text-muted-foreground py-3 px-4">Date</th>
                <th className="text-center text-xs font-semibold text-muted-foreground py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentFiles.map((file, idx) => (
                <tr
                  key={idx}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <File className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">{file.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-muted-foreground">{file.type}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-muted-foreground">{file.size}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-muted-foreground">{file.date}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 hover:bg-background rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-background rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
