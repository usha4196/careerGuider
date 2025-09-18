import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Briefcase, GraduationCap, Mail, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';

const profileData = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  phone: '+91 12345 67890',
  location: 'Mumbai, India',
  aadhar: '**** **** 1234',
  nationality: 'Indian',
  age: 21,
  interests: ['Artificial Intelligence', 'Web Development', 'Photography', 'Hiking'],
  skills: ['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Docker'],
  achievements: [
    {
      type: 'Certificate',
      title: 'Certified TensorFlow Developer',
      issuer: 'Google',
      icon: <GraduationCap className="h-5 w-5 text-blue-500" />,
    },
    {
      type: 'Award',
      title: 'Winner, Smart India Hackathon 2023',
      issuer: 'Govt. of India',
      icon: <Award className="h-5 w-5 text-yellow-500" />,
    },
    {
      type: 'Offer Letter',
      title: 'Software Engineer Intern',
      issuer: 'Innovate Corp',
      icon: <Briefcase className="h-5 w-5 text-green-500" />,
    },
    {
        type: 'Appreciation',
        title: 'Top Performer of the Month',
        issuer: 'College Coding Club',
        icon: <Star className="h-5 w-5 text-red-500" />,
      },
  ],
};

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <Avatar className="h-24 w-24 border-4 border-primary">
          <AvatarImage src="https://picsum.photos/seed/user-profile/128/128" alt={profileData.name} data-ai-hint="person face" />
          <AvatarFallback>{profileData.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            {profileData.name}
          </h1>
          <p className="text-muted-foreground">Aspiring Software Engineer & AI Enthusiast</p>
          <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Mail className="h-4 w-4" /> {profileData.email}</span>
            <span className="flex items-center gap-1.5"><Phone className="h-4 w-4" /> {profileData.phone}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {profileData.location}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-8 lg:col-span-2">
            <Card>
                <CardHeader><CardTitle>Interests & Skills</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold mb-2">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                    {profileData.interests.map((interest) => (
                        <Badge key={interest} variant="secondary">{interest}</Badge>
                    ))}
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                    {profileData.skills.map((skill) => (
                        <Badge key={skill} variant="default">{skill}</Badge>
                    ))}
                    </div>
                </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Achievements & Documents</CardTitle></CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {profileData.achievements.map((item, index) => (
                        <li key={index} className="flex items-center gap-4 p-3 rounded-md hover:bg-muted/50 transition-colors">
                            <div className="flex-shrink-0">{item.icon}</div>
                            <div>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-sm text-muted-foreground">{item.issuer}</p>
                            </div>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
            <Card>
                <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Age</span>
                        <span>{profileData.age}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Nationality</span>
                        <span>{profileData.nationality}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Aadhar</span>
                        <span>{profileData.aadhar}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
