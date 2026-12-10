from django.http import JsonResponse


def home_overview(request):
    region = request.GET.get("region", "Global")
    return JsonResponse({
        "project": "CompSciTrail",
        "purpose": "Open overview, regional choices and clear routes into computing content",
        "selected_region": region,
        "regions": ["Global", "India", "UK", "US"],
        "routes": [
            {"label": "Overview", "path": "/overview"},
            {"label": "Curriculum", "path": "/curriculum"},
        ],
    })