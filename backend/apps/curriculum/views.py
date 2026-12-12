from django.http import JsonResponse

REGIONAL_CURRICULUM = {
    "Global": {
        "title": "Global Computing Science Curriculum",
        "summary": "Core foundations in computational thinking, algorithms, programming, and systems.",
        "standards": ["Computational Thinking", "Data & Algorithms", "Software & Systems"],
    },
    "India": {
        "title": "India Regional Computing Track",
        "summary": "Foundational computing, Python programming, problem solving, and practical lab skills.",
        "standards": ["NEP Computing Concepts", "Python & Logic", "Applied Lab Projects"],
    },
    "UK": {
        "title": "UK Computing Curriculum Track",
        "summary": "Structured progression across computer science principles, digital systems, and coding.",
        "standards": ["Algorithms & Logic", "Computer Systems", "Programming"],
    },
    "US": {
        "title": "US Computing Pathways Track",
        "summary": "Core computing concepts, abstraction, data representation, and software development.",
        "standards": ["Algorithms & Programming", "Computing Systems", "Networks & Data"],
    },
}

COURSES_PART_1 = [
    {
        "id": 1,
        "code": "CS-101",
        "title": "Introduction to Computing & Binary Systems",
        "level": "Beginner",
        "duration": "4 Weeks",
        "regions": ["Global", "India", "UK", "US"],
        "description": "Covers hardware basics, binary/hex representation, OS concepts, and problem-solving steps.",
    },
    {
        "id": 2,
        "code": "CS-102",
        "title": "Algorithms, Flowcharts & Core Data Structures",
        "level": "Beginner",
        "duration": "6 Weeks",
        "regions": ["Global", "India", "UK", "US"],
        "description": "Step-by-step logic building, arrays, lists, searching, sorting, and complexity basics.",
    },
    {
        "id": 3,
        "code": "CS-103",
        "title": "Programming Foundations with Python",
        "level": "Intermediate",
        "duration": "6 Weeks",
        "regions": ["Global", "India", "US"],
        "description": "Variables, control flow, functions, modules, file handling, and clean coding practices.",
    },
    {
        "id": 4,
        "code": "CS-104",
        "title": "Web Fundamentals & Data Representation",
        "level": "Intermediate",
        "duration": "5 Weeks",
        "regions": ["Global", "India", "UK", "US"],
        "description": "How structured data, APIs, and modern web interfaces work together.",
    },
]


def _filter_courses(region: str, level: str):
    items = COURSES_PART_1
    if region and region != "All":
        items = [c for c in items if region in c["regions"]]
    if level and level != "All":
        items = [c for c in items if c["level"].lower() == level.lower()]
    return items


def curriculum_overview(request):
    region = request.GET.get("region", "Global")
    overview = REGIONAL_CURRICULUM.get(region, REGIONAL_CURRICULUM["Global"])
    return JsonResponse({
        "region": region,
        "overview": overview,
        "courses": _filter_courses(region, "All"),
    })


def curriculum_list(request):
    region = request.GET.get("region", "Global")
    level = request.GET.get("level", "All")
    courses = _filter_courses(region, level)
    return JsonResponse({
        "region": region,
        "level": level,
        "count": len(courses),
        "courses": courses,
    })