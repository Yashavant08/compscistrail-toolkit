from django.http import JsonResponse


def curriculum_list(request):
    return JsonResponse({
        "modules": [
            {"id": 1, "title": "Computing Fundamentals", "slug": "computing-fundamentals"},
            {"id": 2, "title": "Algorithms & Problem Solving", "slug": "algorithms-problem-solving"},
        ]
    })