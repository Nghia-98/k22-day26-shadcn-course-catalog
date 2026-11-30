import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatPrice } from '@/lib/format';

interface Course {
  id: string;
  name: string;
  price: number;
  level: string;
}

const courses: Course[] = [
  { id: 'c1', name: 'Lập trình Front-end cơ bản', price: 0, level: 'Cơ bản' },
  { id: 'c2', name: 'ReactJS Pro', price: 1490000, level: 'Trung cấp' },
  { id: 'c3', name: 'NodeJS Back-end', price: 1690000, level: 'Trung cấp' },
  { id: 'c4', name: 'Full-stack Advanced', price: 2990000, level: 'Nâng cao' },
];

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const keyword = searchText.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => course.name.toLowerCase().includes(keyword));

  const selectedCourse = courses.find((course) => course.id === selectedCourseId);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-bold">Danh mục khóa học</h1>

      <p className="text-sm text-muted-foreground mt-2">
        {selectedCourse ? (
          <>
            Đang đăng ký: <span className="font-medium text-foreground">{selectedCourse.name}</span>
          </>
        ) : (
          'Chưa chọn khóa học'
        )}
      </p>

      <div className="flex flex-col gap-2 mt-2">
        <Label htmlFor="search">Tìm khóa học</Label>
        <Input
          id="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Nhập tên khóa học..."
          className='h-11 text-base'
        />
      </div>

      {filteredCourses.length === 0 ? (
        <p className="text-sm text-muted-foreground">Không tìm thấy khóa học nào</p>
      ) : (
        <div className="flex flex-col gap-4 mt-2">
          {filteredCourses.map((course) => {
            const isSelected = course.id === selectedCourseId;
            return (
              <Card key={course.id} className={isSelected ? 'ring-2 ring-primary' : ''}>
                <CardHeader>
                  <CardTitle>{course.name}</CardTitle>
                  <CardDescription>{course.level}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(course.price)}</span>
                  <Button
                    variant={isSelected ? 'secondary' : 'outline'}
                    onClick={() => setSelectedCourseId(course.id)}
                    className={'cursor-pointer'}
                  >
                    {isSelected ? 'Đã đăng ký' : 'Đăng ký'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
